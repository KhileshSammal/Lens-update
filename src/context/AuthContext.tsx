import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, useRef } from "react";
import type { SupabaseClient, User as SupabaseUser } from "@supabase/supabase-js";
import {
  getSupabaseClient,
  handleDatabaseError,
  isSupabaseConfigured,
  OperationType,
  setCachedSupabaseUserMeta,
} from "../supabase";

const ADMIN_EMAIL = "khileshsammal.work@gmail.com";
const LOCAL_SAVED_ROUTES_KEY = "ll_local_saved_routes";
const MAX_LOCAL_SAVED_ROUTES = 100;

function sanitizeRouteId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128);
}

function isSafeSlug(slug: string): boolean {
  const trimmed = slug.trim();
  if (!trimmed) return false;
  if (/^(https?:\/\/)/i.test(trimmed)) return trimmed.startsWith("https://");
  return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
}

function loadLocalSavedRoutes(): SavedRouteItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_SAVED_ROUTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const items: SavedRouteItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const record = entry as Record<string, unknown>;
      const routeId = typeof record.routeId === "string" ? sanitizeRouteId(record.routeId) : "";
      if (!routeId || seen.has(routeId)) continue;
      const rawSlug = typeof record.slug === "string" ? record.slug.trim().slice(0, 160) : "";
      if (!isSafeSlug(rawSlug)) continue;
      seen.add(routeId);
      items.push({
        routeId,
        userId: "local",
        itemType: record.itemType === "destination" ? "destination" : "blog",
        title: typeof record.title === "string" ? record.title.trim().slice(0, 200) : "",
        slug: rawSlug,
        tag: typeof record.tag === "string" ? record.tag.trim().slice(0, 80) : "",
        createdAtMs:
          typeof record.createdAtMs === "number" && Number.isFinite(record.createdAtMs)
            ? record.createdAtMs
            : Date.now(),
      });
      if (items.length >= MAX_LOCAL_SAVED_ROUTES) break;
    }
    return items;
  } catch {
    return [];
  }
}

function saveLocalSavedRoutes(items: SavedRouteItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const trimmed = items.slice(0, MAX_LOCAL_SAVED_ROUTES);
    window.localStorage.setItem(LOCAL_SAVED_ROUTES_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
  getIdToken: () => Promise<string>;
}

export interface SavedRouteItem {
  routeId: string;
  userId: string;
  itemType: "blog" | "destination";
  title: string;
  slug: string;
  tag: string;
  createdAtMs: number;
}

interface AuthContextValue {
  user: AppUser | null;
  isAuthReady: boolean;
  isAdmin: boolean;
  isSigningIn: boolean;
  authError: string | null;
  savedRoutes: SavedRouteItem[];
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  toggleSaveRoute: (item: {
    routeId: string;
    itemType: "blog" | "destination";
    title: string;
    slug: string;
    tag: string;
  }) => Promise<boolean>;
  isRouteSaved: (routeId: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function mapSupabaseUser(sbUser: SupabaseUser, supabase: SupabaseClient): AppUser {
  const meta = (sbUser.user_metadata || {}) as Record<string, unknown>;
  const rawName =
    (typeof meta.full_name === "string" && meta.full_name) ||
    (typeof meta.name === "string" && meta.name) ||
    (typeof meta.user_name === "string" && meta.user_name) ||
    null;
  const rawPhoto =
    (typeof meta.avatar_url === "string" && meta.avatar_url) ||
    (typeof meta.picture === "string" && meta.picture) ||
    null;

  return {
    uid: sbUser.id,
    email: sbUser.email ?? null,
    displayName: rawName || (sbUser.email ? sbUser.email.split("@")[0] : "Explorer"),
    photoURL: rawPhoto && rawPhoto.startsWith("https://") ? rawPhoto : null,
    emailVerified: Boolean(
      sbUser.email_confirmed_at ||
        sbUser.confirmed_at ||
        sbUser.app_metadata?.provider === "google"
    ),
    getIdToken: async () => {
      const { data } = await supabase.auth.getSession();
      return data.session?.access_token || "";
    },
  };
}

/**
 * AuthProvider exposes Supabase Google Authentication state, admin status,
 * and a live list of the user's bookmarked routes stored in PostgreSQL.
 * Uses dynamic imports + post-paint idle initialization so anonymous homepage visits
 * avoid downloading/parsing the Supabase SDK on the critical rendering path.
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [savedRoutes, setSavedRoutes] = useState<SavedRouteItem[]>([]);

  const authSubStartedRef = useRef(false);
  const syncPromiseRef = useRef<{ uid: string; promise: Promise<void> } | null>(null);

  // Client-side hint for UI visibility; actual permissions are enforced by Postgres RLS & backend JWT verification
  const isAdmin = Boolean(
    user && user.email?.toLowerCase() === ADMIN_EMAIL && user.emailVerified
  );

  // Build an O(1) lookup Set of saved route IDs so cards check bookmark status instantaneously
  const savedRouteIdSet = useMemo(
    () => new Set(savedRoutes.map((route) => route.routeId)),
    [savedRoutes]
  );

  /**
   * Ensures the signed-in user has an up-to-date public profile row (`users`)
   * and an owner-only private email row (`user_private_info`).
   */
  const syncUserDocument = useCallback((appUser: AppUser, supabase: SupabaseClient): Promise<void> => {
    if (!appUser.emailVerified) return Promise.resolve();
    const uid = appUser.uid.slice(0, 128);
    if (syncPromiseRef.current?.uid === uid) {
      return syncPromiseRef.current.promise;
    }

    const promise = (async () => {
      const displayName = (appUser.displayName || "Explorer").trim().slice(0, 100);
      const rawPhoto = appUser.photoURL ? appUser.photoURL.trim().slice(0, 500) : null;
      const photoUrl = rawPhoto && rawPhoto.startsWith("https://") ? rawPhoto : null;
      const nowIso = new Date().toISOString();

      try {
        const { data: existingProfile, error: selectErr } = await supabase
          .from("users")
          .select("uid")
          .eq("uid", uid)
          .maybeSingle();

        if (selectErr) {
          console.error("Failed to check explorer profile in Supabase:", selectErr.message);
          return;
        }

        if (!existingProfile) {
          const { error: insertErr } = await supabase.from("users").insert({
            uid,
            display_name: displayName,
            photo_url: photoUrl,
            role: "explorer",
            created_at: nowIso,
            updated_at: nowIso,
          });
          if (insertErr) {
            console.error("Failed to create explorer profile in Supabase:", insertErr.message);
            return;
          }
        } else {
          const { error: updateErr } = await supabase
            .from("users")
            .update({
              display_name: displayName,
              photo_url: photoUrl,
              updated_at: nowIso,
            })
            .eq("uid", uid);
          if (updateErr) {
            console.error("Failed to update explorer profile in Supabase:", updateErr.message);
          }
        }

        if (appUser.email) {
          const email = appUser.email.trim().toLowerCase().slice(0, 160);
          const { error: privErr } = await supabase.from("user_private_info").upsert(
            {
              uid,
              email,
              updated_at: nowIso,
            },
            { onConflict: "uid" }
          );
          if (privErr) {
            console.error("Failed to sync explorer private email in Supabase:", privErr.message);
          }
        }
      } catch (error) {
        console.error("Failed to sync explorer profile in Supabase:", error);
      }
    })();

    syncPromiseRef.current = { uid, promise };
    return promise;
  }, []);

  // Attach Supabase Auth listener lazily after first paint/idle (or immediately if finishing OAuth callback)
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!isSupabaseConfigured()) {
      setIsAuthReady(true);
      return;
    }

    let isDisposed = false;
    let unsubscribeAuth: (() => void) | null = null;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const attachAuthListener = () => {
      if (isDisposed || authSubStartedRef.current) return;
      authSubStartedRef.current = true;

      void getSupabaseClient()
        .then(async (supabase) => {
          if (isDisposed || !supabase) {
            setIsAuthReady(true);
            return;
          }

          const { data } = await supabase.auth.getSession();
          if (isDisposed) return;

          const initialAppUser = data.session?.user
            ? mapSupabaseUser(data.session.user, supabase)
            : null;
          setCachedSupabaseUserMeta(initialAppUser);
          setUser(initialAppUser);
          setIsAuthReady(true);
          if (initialAppUser) {
            void syncUserDocument(initialAppUser, supabase);
          }

          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange((_event, session) => {
            if (isDisposed) return;
            const nextUser = session?.user ? mapSupabaseUser(session.user, supabase) : null;
            setCachedSupabaseUserMeta(nextUser);
            setUser(nextUser);
            setIsAuthReady(true);
            if (nextUser) {
              void syncUserDocument(nextUser, supabase);
            } else {
              setSavedRoutes(loadLocalSavedRoutes());
            }
          });
          unsubscribeAuth = () => subscription.unsubscribe();
        })
        .catch(() => {
          if (!isDisposed) {
            setIsAuthReady(true);
          }
        });
    };

    const hasOAuthCallbackParams =
      window.location.search.includes("code=") ||
      window.location.hash.includes("access_token=");

    if (hasOAuthCallbackParams) {
      attachAuthListener();
    } else if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(attachAuthListener, { timeout: 1200 });
    } else {
      timerId = globalThis.setTimeout(attachAuthListener, 250);
    }

    return () => {
      isDisposed = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        globalThis.clearTimeout(timerId);
      }
      if (unsubscribeAuth) {
        unsubscribeAuth();
      }
    };
  }, [syncUserDocument]);

  // Load offline local bookmarks when signed out, or sync real-time Supabase saved_routes when signed in
  useEffect(() => {
    if (!user || !user.emailVerified) {
      setSavedRoutes(loadLocalSavedRoutes());
      return;
    }
    if (!isAuthReady) return;

    let active = true;
    let removeChannel: (() => void) | null = null;
    const tablePath = "saved_routes";

    const loadAndSubscribeSavedRoutes = async (supabase: SupabaseClient) => {
      const { data, error } = await supabase
        .from(tablePath)
        .select("route_id,user_id,item_type,title,slug,tag,created_at")
        .eq("user_id", user.uid)
        .order("created_at", { ascending: false })
        .limit(100);

      if (!active) return;
      if (error) {
        handleDatabaseError(error, OperationType.LIST, tablePath);
      }

      const rows: SavedRouteItem[] = (data || []).map((row: Record<string, unknown>) => ({
        routeId: String(row.route_id || ""),
        userId: String(row.user_id || user.uid),
        itemType: row.item_type === "destination" ? "destination" : "blog",
        title: String(row.title || ""),
        slug: String(row.slug || ""),
        tag: String(row.tag || ""),
        createdAtMs:
          typeof row.created_at === "string" && !Number.isNaN(Date.parse(row.created_at))
            ? Date.parse(row.created_at)
            : Date.now(),
      }));
      setSavedRoutes(rows);
    };

    void getSupabaseClient().then(async (supabase) => {
      if (!active || !supabase) return;
      try {
        await loadAndSubscribeSavedRoutes(supabase);
        if (!active) return;

        const channel = supabase
          .channel(`saved-routes-${user.uid}`)
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: tablePath,
              filter: `user_id=eq.${user.uid}`,
            },
            () => {
              if (active) {
                void loadAndSubscribeSavedRoutes(supabase).catch((err) =>
                  console.warn("Saved routes refresh failed:", err)
                );
              }
            }
          )
          .subscribe();

        removeChannel = () => {
          void supabase.removeChannel(channel);
        };
      } catch (err) {
        console.warn("Saved routes listener fallback:", err);
      }
    });

    return () => {
      active = false;
      if (removeChannel) removeChannel();
    };
  }, [isAuthReady, user]);

  const signInWithGoogle = useCallback(async () => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const supabase = await getSupabaseClient();
      if (!supabase) {
        setAuthError(
          "Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment secrets."
        );
        return;
      }
      const redirectTo = `${window.location.origin}${window.location.pathname}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) {
        setAuthError(error.message || "Unable to sign in with Google right now.");
      }
    } catch (error: any) {
      setAuthError(error?.message || "Unable to sign in with Google right now.");
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      const supabase = await getSupabaseClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
      setCachedSupabaseUserMeta(null);
      setUser(null);
      setSavedRoutes(loadLocalSavedRoutes());
    } catch (error) {
      console.error("Sign out error:", error);
    }
  }, []);

  const isRouteSaved = useCallback(
    (routeId: string) => {
      const cleanId = routeId.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128);
      return savedRouteIdSet.has(cleanId);
    },
    [savedRouteIdSet]
  );

  /**
   * Saves or unsaves a guide/article bookmark.
   * Uses local device storage when signed out, or syncs to Supabase `saved_routes` when signed in.
   */
  const toggleSaveRoute = useCallback(
    async (item: {
      routeId: string;
      itemType: "blog" | "destination";
      title: string;
      slug: string;
      tag: string;
    }): Promise<boolean> => {
      const cleanId = sanitizeRouteId(item.routeId);
      if (!cleanId) return false;

      if (!user || !user.emailVerified) {
        const currentLocal = loadLocalSavedRoutes();
        const existsLocal = currentLocal.some((r) => r.routeId === cleanId);
        if (existsLocal) {
          const next = currentLocal.filter((r) => r.routeId !== cleanId);
          saveLocalSavedRoutes(next);
          setSavedRoutes(next);
          return false;
        }
        const safeSlug = item.slug.trim().slice(0, 160);
        if (!isSafeSlug(safeSlug)) return false;
        const newItem: SavedRouteItem = {
          routeId: cleanId,
          userId: "local",
          itemType: item.itemType,
          title: item.title.trim().slice(0, 200),
          slug: safeSlug,
          tag: item.tag.trim().slice(0, 80),
          createdAtMs: Date.now(),
        };
        const next = [newItem, ...currentLocal.filter((r) => r.routeId !== cleanId)].slice(
          0,
          MAX_LOCAL_SAVED_ROUTES
        );
        saveLocalSavedRoutes(next);
        setSavedRoutes(next);
        return true;
      }

      const tablePath = `saved_routes/${cleanId}`;
      const existsAlready = savedRouteIdSet.has(cleanId);

      try {
        const supabase = await getSupabaseClient();
        if (!supabase) {
          throw new Error("Supabase is not configured.");
        }

        if (existsAlready) {
          const { error } = await supabase
            .from("saved_routes")
            .delete()
            .eq("user_id", user.uid)
            .eq("route_id", cleanId);
          if (error) throw error;
          setSavedRoutes((prev) => prev.filter((r) => r.routeId !== cleanId));
          return false;
        }

        await syncUserDocument(user, supabase);
        const nowIso = new Date().toISOString();
        const rowId = `${user.uid}_${cleanId}`.slice(0, 128);
        const { error } = await supabase.from("saved_routes").upsert(
          {
            id: rowId,
            route_id: cleanId,
            user_id: user.uid,
            item_type: item.itemType,
            title: item.title.trim().slice(0, 200),
            slug: item.slug.trim().slice(0, 160),
            tag: item.tag.trim().slice(0, 80),
            created_at: nowIso,
          },
          { onConflict: "user_id,route_id" }
        );
        if (error) throw error;

        setSavedRoutes((prev) => [
          {
            routeId: cleanId,
            userId: user.uid,
            itemType: item.itemType,
            title: item.title.trim().slice(0, 200),
            slug: item.slug.trim().slice(0, 160),
            tag: item.tag.trim().slice(0, 80),
            createdAtMs: Date.now(),
          },
          ...prev.filter((r) => r.routeId !== cleanId),
        ]);
        return true;
      } catch (error) {
        handleDatabaseError(
          error,
          existsAlready ? OperationType.DELETE : OperationType.CREATE,
          tablePath
        );
      }
    },
    [user, savedRouteIdSet, syncUserDocument]
  );

  const contextValue = useMemo(
    () => ({
      user,
      isAuthReady,
      isAdmin,
      isSigningIn,
      authError,
      savedRoutes,
      signInWithGoogle,
      logout,
      toggleSaveRoute,
      isRouteSaved,
    }),
    [
      user,
      isAuthReady,
      isAdmin,
      isSigningIn,
      authError,
      savedRoutes,
      signInWithGoogle,
      logout,
      toggleSaveRoute,
      isRouteSaved,
    ]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}

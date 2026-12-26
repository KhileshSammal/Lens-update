import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";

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

/**
 * AuthProvider exposes local-only bookmark persistence via localStorage
 * with cloud sign-in disabled.
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user] = useState<AppUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [savedRoutes, setSavedRoutes] = useState<SavedRouteItem[]>([]);

  const isAdmin = false;

  const savedRouteIdSet = useMemo(
    () => new Set(savedRoutes.map((route) => route.routeId)),
    [savedRoutes]
  );

  useEffect(() => {
    setSavedRoutes(loadLocalSavedRoutes());
    setIsAuthReady(true);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError("Cloud sign-in is disabled. Bookmarks are saved locally on this device.");
  }, []);

  const logout = useCallback(async () => {
    setAuthError(null);
    setSavedRoutes(loadLocalSavedRoutes());
  }, []);

  const isRouteSaved = useCallback(
    (routeId: string) => {
      const cleanId = routeId.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128);
      return savedRouteIdSet.has(cleanId);
    },
    [savedRouteIdSet]
  );

  /**
   * Saves or unsaves a guide/article bookmark in local device storage.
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
    },
    []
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

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { User, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { auth, db, googleProvider, handleFirestoreError, OperationType } from "../firebase";

const ADMIN_EMAIL = "khileshsammal.work@gmail.com";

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
  user: User | null;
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
 * AuthProvider exposes Firebase Google Authentication state, admin status,
 * and a live list of the user's bookmarked routes stored in Firestore.
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [savedRoutes, setSavedRoutes] = useState<SavedRouteItem[]>([]);

  // Client-side hint for UI visibility; actual permissions are enforced by Firestore rules & backend verification
  const isAdmin = Boolean(user && user.email === ADMIN_EMAIL && user.emailVerified);

  // Build an O(1) lookup Set of saved route IDs so cards check bookmark status instantaneously
  const savedRouteIdSet = useMemo(
    () => new Set(savedRoutes.map((route) => route.routeId)),
    [savedRoutes]
  );

  /**
   * Ensures the signed-in user has an up-to-date public profile document (`users/{uid}`)
   * and an owner-only private email document (`users/{uid}/private/info`).
   */
  const syncUserDocument = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified) return;
    const uid = firebaseUser.uid.slice(0, 128);
    const profileRef = doc(db, "users", uid);
    const privateRef = doc(db, "users", uid, "private", "info");

    try {
      const snap = await getDoc(profileRef);
      const displayName = (firebaseUser.displayName || "Explorer").trim().slice(0, 100);
      const rawPhoto = firebaseUser.photoURL ? firebaseUser.photoURL.trim().slice(0, 500) : null;
      const photoURL = rawPhoto && rawPhoto.startsWith("https://") ? rawPhoto : null;

      if (!snap.exists()) {
        await setDoc(profileRef, {
          uid,
          displayName,
          photoURL,
          role: "explorer",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(profileRef, {
          displayName,
          photoURL,
          updatedAt: serverTimestamp(),
        });
      }

      if (firebaseUser.email) {
        const privSnap = await getDoc(privateRef);
        const email = firebaseUser.email.trim().toLowerCase().slice(0, 160);
        if (!privSnap.exists()) {
          await setDoc(privateRef, {
            uid,
            email,
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(privateRef, {
            email,
            updatedAt: serverTimestamp(),
          });
        }
      }
    } catch (error) {
      console.error("Failed to sync explorer profile:", error);
    }
  }, []);

  // Subscribe to Firebase Auth login/logout transitions
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setIsAuthReady(true);
      if (nextUser) {
        void syncUserDocument(nextUser);
      } else {
        setSavedRoutes([]);
      }
    });
    return () => unsubscribe();
  }, [syncUserDocument]);

  // Listen in real time to the signed-in user's saved routes collection
  useEffect(() => {
    if (!isAuthReady || !user || !user.emailVerified) {
      setSavedRoutes([]);
      return;
    }

    const path = `users/${user.uid}/saved_routes`;
    const unsubscribe = onSnapshot(
      collection(db, "users", user.uid, "saved_routes"),
      (snapshot) => {
        const items: SavedRouteItem[] = snapshot.docs.map((d) => {
          const data = d.data();
          const ms =
            data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          return {
            routeId: String(data.routeId || d.id),
            userId: String(data.userId || user.uid),
            itemType: data.itemType === "destination" ? "destination" : "blog",
            title: String(data.title || ""),
            slug: String(data.slug || ""),
            tag: String(data.tag || ""),
            createdAtMs: ms,
          };
        });
        items.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setSavedRoutes(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, [isAuthReady, user]);

  const signInWithGoogle = useCallback(async () => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      const code = error?.code || "";
      if (code !== "auth/popup-closed-by-user") {
        setAuthError(error?.message || "Unable to sign in with Google right now.");
      }
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
      setSavedRoutes([]);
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
   * Saves or unsaves a guide/article bookmark under `users/{uid}/saved_routes/{cleanId}`.
   * Prompts Google sign-in if the visitor is not yet signed in.
   */
  const toggleSaveRoute = useCallback(
    async (item: {
      routeId: string;
      itemType: "blog" | "destination";
      title: string;
      slug: string;
      tag: string;
    }): Promise<boolean> => {
      if (!user || !user.emailVerified) {
        await signInWithGoogle();
        return false;
      }

      const cleanId = item.routeId.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128);
      const path = `users/${user.uid}/saved_routes/${cleanId}`;
      const docRef = doc(db, "users", user.uid, "saved_routes", cleanId);
      const existsAlready = savedRouteIdSet.has(cleanId);

      try {
        if (existsAlready) {
          await deleteDoc(docRef);
          return false;
        }
        await setDoc(docRef, {
          routeId: cleanId,
          userId: user.uid,
          itemType: item.itemType,
          title: item.title.trim().slice(0, 200),
          slug: item.slug.trim().slice(0, 160),
          tag: item.tag.trim().slice(0, 80),
          createdAt: serverTimestamp(),
        });
        return true;
      } catch (error) {
        handleFirestoreError(
          error,
          existsAlready ? OperationType.DELETE : OperationType.CREATE,
          path
        );
      }
    },
    [user, savedRouteIdSet, signInWithGoogle]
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

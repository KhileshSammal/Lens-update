import type { SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || "").trim();
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || "").trim();

let clientPromise: Promise<SupabaseClient | null> | null = null;
let cachedAuthUser: {
  uid?: string | null;
  email?: string | null;
  emailVerified?: boolean | null;
} | null = null;

/**
 * Returns true when public Supabase project credentials are configured via Vite env vars.
 */
export function isSupabaseConfigured(): boolean {
  return (
    Boolean(SUPABASE_URL) &&
    Boolean(SUPABASE_ANON_KEY) &&
    !SUPABASE_URL.includes("YOUR_PROJECT_REF") &&
    !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_KEY")
  );
}

/**
 * Updates cached auth metadata for structured error diagnostics without forcing eager SDK loads.
 */
export function setCachedSupabaseUserMeta(
  user: { uid?: string | null; email?: string | null; emailVerified?: boolean | null } | null
): void {
  cachedAuthUser = user;
}

/**
 * Lazily initializes and caches the Supabase browser client so initial homepage paint
 * does not pay bundle parse/init cost when visiting anonymously.
 */
export function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured()) {
    return Promise.resolve(null);
  }
  if (!clientPromise) {
    clientPromise = import("@supabase/supabase-js").then(({ createClient }) =>
      createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
        },
      })
    );
  }
  return clientPromise;
}

/**
 * Database operation labels used for structured permission/network error logging.
 */
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface DatabaseErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  };
}

/**
 * Wraps Supabase database errors with table/operation context, logs diagnostics,
 * and rethrows structured JSON for ErrorBoundary or UI handlers.
 */
export function handleDatabaseError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errMsg =
    error && typeof error === "object" && "message" in error
      ? String((error as { message?: unknown }).message)
      : error instanceof Error
        ? error.message
        : String(error);

  const errInfo: DatabaseErrorInfo = {
    error: errMsg,
    operationType,
    path,
    authInfo: {
      userId: cachedAuthUser?.uid ?? null,
      email: cachedAuthUser?.email ?? null,
      emailVerified: cachedAuthUser?.emailVerified ?? null,
    },
  };
  console.error("Supabase Database Error:", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

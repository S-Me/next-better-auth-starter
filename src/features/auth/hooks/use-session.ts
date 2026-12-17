import { authClient } from "../services/auth-client";
import type { SessionUser } from "../types";

/**
 * Client hook for the Better Auth session. Returns a typed SessionUser
 * (or null) plus pending/error flags. Never import server-only modules
 * from here — it runs in client components.
 */
export function useSession() {
  const { data, error, isPending, refetch } = authClient.useSession();

  return {
    user: (data?.user ?? null) as SessionUser | null,
    session: data?.session ?? null,
    isPending,
    error,
    refetch,
  };
}

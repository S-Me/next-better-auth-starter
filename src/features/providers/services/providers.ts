import "server-only";

import type { Provider } from "../types";

/**
 * Server-side business logic for the providers slice (scaffold).
 * No provider table exists yet — schema is frozen for this refactor.
 * API keys must be encrypted at rest via shared/lib/crypto.ts once
 * persistence lands; ownership checks stay in the repository.
 */
export async function listProviders(): Promise<Provider[]> {
  return [];
}

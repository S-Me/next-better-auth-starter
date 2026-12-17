import "server-only";

import type { Run } from "../types";

/**
 * Server-side business logic for the runs slice (scaffold).
 * No runs table exists yet — schema is frozen for this refactor.
 * Run access is read-only ({ run: ["read"] }); ownership checks stay in
 * the repository.
 */
export async function listRuns(): Promise<Run[]> {
  return [];
}

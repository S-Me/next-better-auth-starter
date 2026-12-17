import "server-only";

import type { Agent } from "../types";

/**
 * Server-side business logic for the agents slice.
 *
 * Scaffold state: no agent table exists yet (the database schema is frozen
 * for this refactor), so listing returns an empty set. When the schema
 * lands, delegate persistence to ../repository/agents.ts — ownership checks
 * (resource.userId === user.id) belong in the repository.
 */
export async function listAgents(): Promise<Agent[]> {
  return [];
}

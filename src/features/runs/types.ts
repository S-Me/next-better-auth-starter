/**
 * Runs slice types (scaffold). A "run" is one execution of an agent.
 * Dates are ISO strings because they cross the JSON API boundary.
 */

export type RunStatus = "queued" | "running" | "succeeded" | "failed";

export interface Run {
  id: string;
  /** Owning agent, once the agents schema lands. */
  agentId?: string | null;
  status: RunStatus;
  startedAt: string;
  finishedAt?: string | null;
}

/** Response shape of GET /api/runs. */
export interface RunsListResponse {
  runs: Run[];
}

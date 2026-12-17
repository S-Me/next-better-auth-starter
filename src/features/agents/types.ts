/**
 * Agents slice types. The feature ships as a scaffold — these types define
 * the contract future schema/API work will implement. Dates are ISO strings
 * because they cross the JSON API boundary.
 */

export type AgentStatus = "draft" | "active" | "paused";

export interface Agent {
  id: string;
  name: string;
  description?: string | null;
  status: AgentStatus;
  createdAt: string;
  updatedAt: string;
}

/** Response shape of GET /api/agents. */
export interface AgentsListResponse {
  agents: Agent[];
}

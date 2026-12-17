import useSWR from "swr";

import type { Agent, AgentsListResponse } from "../types";

/**
 * Client hook for the agents list (GET /api/agents).
 * The endpoint is RBAC-guarded ({ agent: ["read"] }); 401/403 surface as
 * the hook's error state for screens to render.
 */

const fetcher = async (url: string): Promise<AgentsListResponse> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to load agents (${response.status} ${response.statusText})`,
    );
  }
  return response.json();
};

export function useAgents() {
  const { data, error, isLoading, mutate } =
    useSWR<AgentsListResponse>("/api/agents", fetcher);

  return {
    agents: (data?.agents ?? []) as Agent[],
    error,
    isLoading,
    mutate,
  };
}

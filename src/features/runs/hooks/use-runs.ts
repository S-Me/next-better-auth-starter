import useSWR from "swr";

import type { Run, RunsListResponse } from "../types";

/** Client hook for the runs list (GET /api/runs, RBAC-guarded). */

const fetcher = async (url: string): Promise<RunsListResponse> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to load runs (${response.status} ${response.statusText})`,
    );
  }
  return response.json();
};

export function useRuns() {
  const { data, error, isLoading, mutate } =
    useSWR<RunsListResponse>("/api/runs", fetcher);

  return {
    runs: (data?.runs ?? []) as Run[],
    error,
    isLoading,
    mutate,
  };
}

import useSWR from "swr";

import type { Provider, ProvidersListResponse } from "../types";

/** Client hook for the providers list (GET /api/providers, RBAC-guarded). */

const fetcher = async (url: string): Promise<ProvidersListResponse> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to load providers (${response.status} ${response.statusText})`,
    );
  }
  return response.json();
};

export function useProviders() {
  const { data, error, isLoading, mutate } =
    useSWR<ProvidersListResponse>("/api/providers", fetcher);

  return {
    providers: (data?.providers ?? []) as Provider[],
    error,
    isLoading,
    mutate,
  };
}

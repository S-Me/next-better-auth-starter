/**
 * Providers slice types (scaffold). A "provider" is a configured LLM/API
 * credential the app can call (see shared/lib/llm.ts). Dates are ISO
 * strings because they cross the JSON API boundary.
 */

export interface Provider {
  id: string;
  name: string;
  /** e.g. "openai" | "anthropic" | "openai-compatible" */
  provider: string;
  createdAt: string;
  updatedAt: string;
}

/** Response shape of GET /api/providers. */
export interface ProvidersListResponse {
  providers: Provider[];
}

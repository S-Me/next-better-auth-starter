import "server-only";

/**
 * SearXNG metasearch client.
 *
 * Configure via env:
 *   SEARXNG_BASE_URL = e.g. "http://localhost:8080" (instance with JSON format enabled)
 *
 * Future features (agents web tool, research skills) call `webSearch`
 * instead of implementing their own HTTP clients.
 */

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}

export class SearchError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "SearchError";
  }
}

interface SearxngResponse {
  results?: Array<{
    title?: string;
    url?: string;
    content?: string;
  }>;
}

export async function webSearch(
  query: string,
  options: { limit?: number; language?: string } = {},
): Promise<SearchResult[]> {
  const baseUrl = process.env.SEARXNG_BASE_URL;
  if (!baseUrl) {
    throw new SearchError(
      "SEARXNG_BASE_URL is not set — the search client is wired for future features but has no instance configured in this template.",
    );
  }

  const url = new URL("/search", baseUrl);
  url.searchParams.set("q", query);
  url.searchParams.set("format", "json");
  if (options.language) url.searchParams.set("language", options.language);

  let response: Response;
  try {
    response = await fetch(url, { headers: { Accept: "application/json" } });
  } catch (cause) {
    throw new SearchError(`Failed to reach SearXNG at ${baseUrl}: ${String(cause)}`);
  }

  if (!response.ok) {
    throw new SearchError(
      `SearXNG returned ${response.status}`,
      response.status,
    );
  }

  const data = (await response.json()) as SearxngResponse;
  const results = (data.results ?? []).slice(0, options.limit ?? 10);
  return results.map((result) => ({
    title: result.title ?? "",
    url: result.url ?? "",
    snippet: result.content ?? "",
  }));
}

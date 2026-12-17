/**
 * Tools slice types (placeholder for the future tools feature).
 * A "tool" is a callable capability an agent can use (web search via
 * shared/lib/search.ts, headless browsing via shared/lib/browser.ts, ...).
 */

export interface Tool {
  id: string;
  name: string;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

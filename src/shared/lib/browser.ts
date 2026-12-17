import "server-only";

/**
 * Stealth browser client (headless browsing for tools/skills).
 *
 * Future features that need to render or scrape JS-heavy pages should go
 * through `withPage` so browser lifecycle and stealth settings stay in
 * one place. Requires a Playwright/puppeteer driver — install the driver
 * dependency together with the first feature that uses it.
 */

export interface PageHandle {
  /** Navigate and return the rendered HTML of the page. */
  content(): Promise<string>;
  close(): Promise<void>;
}

export class BrowserError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BrowserError";
  }
}

export async function withPage<T>(
  _url: string,
  _handler: (page: PageHandle) => Promise<T>,
): Promise<T> {
  throw new BrowserError(
    "Stealth browser driver is not installed yet — it ships together with the first feature that needs headless browsing.",
  );
}

import "server-only";

/**
 * Drizzle queries for the providers slice (scaffold — schema frozen).
 *
 * When the providers schema lands: scope every query by the owning userId,
 * store API keys encrypted (shared/lib/crypto.ts), never return secrets to
 * the client (send name + last4 only).
 */
export {};

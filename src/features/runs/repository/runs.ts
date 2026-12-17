import "server-only";

/**
 * Drizzle queries for the runs slice (scaffold — schema frozen).
 * When the runs schema lands: scope every query by the owning userId and
 * keep writes restricted to the agents runtime, not user input.
 */
export {};

/**
 * Skills slice types (placeholder for the future skills feature).
 * A "skill" is a reusable prompt/procedure bundle an agent can be given.
 */

export interface Skill {
  id: string;
  name: string;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

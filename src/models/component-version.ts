import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentVersion = {
  /** Component type. */
  componentType: string;
  /** List of versions. */
  versions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentVersionSchema: Schema<ComponentVersion> = s.object<ComponentVersion>(
  {
    componentType: s.string(),
    versions: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);

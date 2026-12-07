import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AzElEphemerisFilter = {
  /** Unique identifier of the azimuth elevation ephemeris. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azElEphemerisFilterSchema: Schema<AzElEphemerisFilter> = s.object<AzElEphemerisFilter>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);

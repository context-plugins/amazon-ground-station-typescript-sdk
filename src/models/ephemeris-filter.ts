import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { azElEphemerisFilterSchema, type AzElEphemerisFilter } from "./az-el-ephemeris-filter.js";

/** Exactly one member is set. */
export type EphemerisFilter = {
  azEl?: AzElEphemerisFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisFilterSchema: Schema<EphemerisFilter> = s.object<EphemerisFilter>(
  {
    azEl: s.optional(s.lazy(() => azElEphemerisFilterSchema)),
  },
  { additionalProperties: s.json() },
);

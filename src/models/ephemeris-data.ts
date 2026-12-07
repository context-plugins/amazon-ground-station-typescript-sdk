import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { azElEphemerisSchema, type AzElEphemeris } from "./az-el-ephemeris.js";
import { oemEphemerisSchema, type OemEphemeris } from "./oem-ephemeris.js";
import { tleEphemerisSchema, type TleEphemeris } from "./tle-ephemeris.js";

/** Exactly one member is set. */
export type EphemerisData = {
  tle?: TleEphemeris;
  oem?: OemEphemeris;
  azEl?: AzElEphemeris;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisDataSchema: Schema<EphemerisData> = s.object<EphemerisData>(
  {
    tle: s.optional(s.lazy(() => tleEphemerisSchema)),
    oem: s.optional(s.lazy(() => oemEphemerisSchema)),
    azEl: s.optional(s.lazy(() => azElEphemerisSchema)),
  },
  { additionalProperties: s.json() },
);

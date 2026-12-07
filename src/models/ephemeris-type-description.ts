import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ephemerisDescriptionSchema, type EphemerisDescription } from "./ephemeris-description.js";

/** Exactly one member is set. */
export type EphemerisTypeDescription = {
  tle?: EphemerisDescription;
  oem?: EphemerisDescription;
  azEl?: EphemerisDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisTypeDescriptionSchema: Schema<EphemerisTypeDescription> =
  s.object<EphemerisTypeDescription>(
    {
      tle: s.optional(s.lazy(() => ephemerisDescriptionSchema)),
      oem: s.optional(s.lazy(() => ephemerisDescriptionSchema)),
      azEl: s.optional(s.lazy(() => ephemerisDescriptionSchema)),
    },
    { additionalProperties: s.json() },
  );

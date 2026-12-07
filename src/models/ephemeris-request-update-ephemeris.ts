import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EphemerisRequestUpdateEphemeris = {
  /** Enable or disable the ephemeris. Changing this value doesn't require re-validation. */
  enabled: boolean;
  /** A name that you can use to identify the ephemeris. */
  name?: string;
  /**
   * A priority score that determines which ephemeris to use when multiple ephemerides overlap.
   * Higher numbers take precedence. The default is 1. Must be 1 or greater.
   */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisRequestUpdateEphemerisSchema: Schema<EphemerisRequestUpdateEphemeris> =
  s.object<EphemerisRequestUpdateEphemeris>(
    {
      enabled: s.boolean(),
      name: s.optional(s.string()),
      priority: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

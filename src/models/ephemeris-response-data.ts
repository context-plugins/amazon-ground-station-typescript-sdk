import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ephemerisTypeSchema, type EphemerisType } from "./ephemeris-type.js";

export type EphemerisResponseData = {
  /** Unique identifier of the ephemeris. Appears only for custom ephemerides. */
  ephemerisId?: string;
  /** Type of ephemeris. */
  ephemerisType: EphemerisType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisResponseDataSchema: Schema<EphemerisResponseData> = s.object<EphemerisResponseData>(
  {
    ephemerisId: s.optional(s.string()),
    ephemerisType: ephemerisTypeSchema,
  },
  { additionalProperties: s.json() },
);

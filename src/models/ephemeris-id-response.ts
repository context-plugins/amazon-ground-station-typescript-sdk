import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EphemerisIdResponse = {
  /** The AWS Ground Station ephemeris ID. */
  ephemerisId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisIdResponseSchema: Schema<EphemerisIdResponse> = s.object<EphemerisIdResponse>(
  {
    ephemerisId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

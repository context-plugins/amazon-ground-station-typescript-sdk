import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ephemerisDataSchema, type EphemerisData } from "./ephemeris-data.js";

export type EphemerisRequest = {
  /** The satellite ID that associates this ephemeris with a satellite in AWS Ground Station. */
  satelliteId?: string;
  /** Set to true to enable the ephemeris after validation. Set to false to keep it disabled. */
  enabled?: boolean;
  /**
   * A priority score that determines which ephemeris to use when multiple ephemerides overlap.
   * Higher numbers take precedence. The default is 1. Must be 1 or greater.
   */
  priority?: number;
  /** An overall expiration time for the ephemeris in UTC, after which it will become EXPIRED. */
  expirationTime?: string;
  /** A name that you can use to identify the ephemeris. */
  name: string;
  /** The ARN of the KMS key to use for encrypting the ephemeris. */
  kmsKeyArn?: string;
  /** Exactly one member is set. */
  ephemeris?: EphemerisData;
  /** Tags assigned to an ephemeris. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisRequestSchema: Schema<EphemerisRequest> = s.object<EphemerisRequest>(
  {
    satelliteId: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    priority: s.optional(s.int()),
    expirationTime: s.optional(s.string()),
    name: s.string(),
    kmsKeyArn: s.optional(s.string()),
    ephemeris: s.optional(s.lazy(() => ephemerisDataSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);

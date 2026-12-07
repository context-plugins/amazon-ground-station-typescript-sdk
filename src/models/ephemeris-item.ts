import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ephemerisTypeAwsGroundStationEphemeridesApiSchema,
  type EphemerisTypeAwsGroundStationEphemeridesApi,
} from "./ephemeris-type-aws-ground-station-ephemerides-api.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";
import {
  statusAwsGroundStationEphemeridesApiSchema,
  type StatusAwsGroundStationEphemeridesApi,
} from "./status-aws-ground-station-ephemerides-api.js";

export type EphemerisItem = {
  /** The AWS Ground Station ephemeris ID. */
  ephemerisId?: string;
  /** The type of ephemeris. */
  ephemerisType?: EphemerisTypeAwsGroundStationEphemeridesApi;
  /** The status of the ephemeris. */
  status?: StatusAwsGroundStationEphemeridesApi;
  /**
   * A priority score that determines which ephemeris to use when multiple ephemerides overlap.
   * Higher numbers take precedence. The default is 1. Must be 1 or greater.
   */
  priority?: number;
  /** Whether or not the ephemeris is enabled. */
  enabled?: boolean;
  /** The time the ephemeris was uploaded in UTC. */
  creationTime?: string;
  /** A name that you can use to identify the ephemeris. */
  name?: string;
  sourceS3Object?: S3Object;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisItemSchema: Schema<EphemerisItem> = s.object<EphemerisItem>(
  {
    ephemerisId: s.optional(s.string()),
    ephemerisType: s.optional(s.lazy(() => ephemerisTypeAwsGroundStationEphemeridesApiSchema)),
    status: s.optional(s.lazy(() => statusAwsGroundStationEphemeridesApiSchema)),
    priority: s.optional(s.int()),
    enabled: s.optional(s.boolean()),
    creationTime: s.optional(s.string()),
    name: s.optional(s.string()),
    sourceS3Object: s.optional(s.lazy(() => s3ObjectSchema)),
  },
  { additionalProperties: s.json() },
);

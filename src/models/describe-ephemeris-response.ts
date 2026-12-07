import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ephemerisErrorReasonSchema, type EphemerisErrorReason } from "./ephemeris-error-reason.js";
import {
  ephemerisTypeDescriptionSchema,
  type EphemerisTypeDescription,
} from "./ephemeris-type-description.js";
import { invalidReasonSchema, type InvalidReason } from "./invalid-reason.js";
import {
  statusAwsGroundStationEphemeridesApiSchema,
  type StatusAwsGroundStationEphemeridesApi,
} from "./status-aws-ground-station-ephemerides-api.js";

export type DescribeEphemerisResponse = {
  /** The AWS Ground Station ephemeris ID. */
  ephemerisId?: string;
  /** The AWS Ground Station satellite ID associated with ephemeris. */
  satelliteId?: string;
  /** The status of the ephemeris. */
  status?: StatusAwsGroundStationEphemeridesApi;
  /**
   * A priority score that determines which ephemeris to use when multiple ephemerides overlap.
   * Higher numbers take precedence. The default is 1. Must be 1 or greater.
   */
  priority?: number;
  /** The time the ephemeris was uploaded in UTC. */
  creationTime?: string;
  /** Whether or not the ephemeris is enabled. */
  enabled?: boolean;
  /** A name that you can use to identify the ephemeris. */
  name?: string;
  /** Tags assigned to an ephemeris. */
  tags?: Record<string, string>;
  /** Exactly one member is set. */
  suppliedData?: EphemerisTypeDescription;
  /** Reason that an ephemeris failed validation. Appears only when the status is INVALID. */
  invalidReason?: InvalidReason;
  /**
   * Detailed error information for ephemerides with INVALID status. Provides specific error codes
   * and messages to help diagnose validation failures.
   */
  errorReasons?: EphemerisErrorReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEphemerisResponseSchema: Schema<DescribeEphemerisResponse> =
  s.object<DescribeEphemerisResponse>(
    {
      ephemerisId: s.optional(s.string()),
      satelliteId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsGroundStationEphemeridesApiSchema)),
      priority: s.optional(s.int()),
      creationTime: s.optional(s.string()),
      enabled: s.optional(s.boolean()),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      suppliedData: s.optional(s.lazy(() => ephemerisTypeDescriptionSchema)),
      invalidReason: s.optional(s.lazy(() => invalidReasonSchema)),
      errorReasons: s.optional(s.array(s.lazy(() => ephemerisErrorReasonSchema))),
    },
    { additionalProperties: s.json() },
  );

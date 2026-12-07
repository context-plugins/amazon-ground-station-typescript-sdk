import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ephemerisTypeEphemeridesRequestSchema,
  type EphemerisTypeEphemeridesRequest,
} from "./ephemeris-type-ephemerides-request.js";
import {
  statusListAwsGroundStationEphemeridesApiSchema,
  type StatusListAwsGroundStationEphemeridesApi,
} from "./status-list-aws-ground-station-ephemerides-api.js";

export type EphemeridesRequest = {
  /** The AWS Ground Station satellite ID to list ephemeris for. */
  satelliteId?: string;
  /** Filter ephemerides by type. If not specified, all ephemeris types will be returned. */
  ephemerisType?: EphemerisTypeEphemeridesRequest;
  /**
   * The start time for the list operation in UTC. Returns ephemerides with expiration times within
   * your specified time range.
   */
  startTime: string;
  /**
   * The end time for the list operation in UTC. Returns ephemerides with expiration times within
   * your specified time range.
   */
  endTime: string;
  /** The list of ephemeris status to return. */
  statusList?: StatusListAwsGroundStationEphemeridesApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemeridesRequestSchema: Schema<EphemeridesRequest> = s.object<EphemeridesRequest>(
  {
    satelliteId: s.optional(s.string()),
    ephemerisType: s.optional(s.lazy(() => ephemerisTypeEphemeridesRequestSchema)),
    startTime: s.string(),
    endTime: s.string(),
    statusList: s.optional(s.array(s.lazy(() => statusListAwsGroundStationEphemeridesApiSchema))),
  },
  { additionalProperties: s.json() },
);

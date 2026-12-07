import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the ephemeris. */
export const StatusAwsGroundStationEphemeridesApi = {
  Validating: "VALIDATING",
  Invalid: "INVALID",
  Error: "ERROR",
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Expired: "EXPIRED",
} as const;
export type StatusAwsGroundStationEphemeridesApi =
  | (typeof StatusAwsGroundStationEphemeridesApi)[keyof typeof StatusAwsGroundStationEphemeridesApi]
  | (string & {});

export const statusAwsGroundStationEphemeridesApiSchema: EnumSchema<StatusAwsGroundStationEphemeridesApi> =
  s.enumOf<StatusAwsGroundStationEphemeridesApi>(StatusAwsGroundStationEphemeridesApi);

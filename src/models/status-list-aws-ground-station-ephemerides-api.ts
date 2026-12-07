import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListAwsGroundStationEphemeridesApi = {
  Validating: "VALIDATING",
  Invalid: "INVALID",
  Error: "ERROR",
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Expired: "EXPIRED",
} as const;
export type StatusListAwsGroundStationEphemeridesApi =
  | (typeof StatusListAwsGroundStationEphemeridesApi)[keyof typeof StatusListAwsGroundStationEphemeridesApi]
  | (string & {});

export const statusListAwsGroundStationEphemeridesApiSchema: EnumSchema<StatusListAwsGroundStationEphemeridesApi> =
  s.enumOf<StatusListAwsGroundStationEphemeridesApi>(StatusListAwsGroundStationEphemeridesApi);

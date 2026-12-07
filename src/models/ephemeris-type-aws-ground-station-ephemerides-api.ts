import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of ephemeris. */
export const EphemerisTypeAwsGroundStationEphemeridesApi = {
  Tle: "TLE",
  Oem: "OEM",
  AzEl: "AZ_EL",
  ServiceManaged: "SERVICE_MANAGED",
} as const;
export type EphemerisTypeAwsGroundStationEphemeridesApi =
  | (typeof EphemerisTypeAwsGroundStationEphemeridesApi)[keyof typeof EphemerisTypeAwsGroundStationEphemeridesApi]
  | (string & {});

export const ephemerisTypeAwsGroundStationEphemeridesApiSchema: EnumSchema<EphemerisTypeAwsGroundStationEphemeridesApi> =
  s.enumOf<EphemerisTypeAwsGroundStationEphemeridesApi>(EphemerisTypeAwsGroundStationEphemeridesApi);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The EphemerisSource that generated a given ephemeris. */
export const SourceAwsGroundStationSatelliteApi = {
  CustomerProvided: "CUSTOMER_PROVIDED",
  SpaceTrack: "SPACE_TRACK",
} as const;
export type SourceAwsGroundStationSatelliteApi =
  | (typeof SourceAwsGroundStationSatelliteApi)[keyof typeof SourceAwsGroundStationSatelliteApi]
  | (string & {});

export const sourceAwsGroundStationSatelliteApiSchema: EnumSchema<SourceAwsGroundStationSatelliteApi> =
  s.enumOf<SourceAwsGroundStationSatelliteApi>(SourceAwsGroundStationSatelliteApi);

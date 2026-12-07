import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FailureCode = {
  InternalError: "INTERNAL_ERROR",
  InvalidSatelliteArn: "INVALID_SATELLITE_ARN",
  InvalidUpdateContactRequest: "INVALID_UPDATE_CONTACT_REQUEST",
  EphemerisNotFound: "EPHEMERIS_NOT_FOUND",
  EphemerisTimeRangeInvalid: "EPHEMERIS_TIME_RANGE_INVALID",
  EphemerisNotEnabled: "EPHEMERIS_NOT_ENABLED",
  SatelliteDoesNotMatchEphemeris: "SATELLITE_DOES_NOT_MATCH_EPHEMERIS",
  NotOnboardedToAzelEphemeris: "NOT_ONBOARDED_TO_AZEL_EPHEMERIS",
  AzelEphemerisNotFound: "AZEL_EPHEMERIS_NOT_FOUND",
  AzelEphemerisWrongGroundStation: "AZEL_EPHEMERIS_WRONG_GROUND_STATION",
  AzelEphemerisInvalidStatus: "AZEL_EPHEMERIS_INVALID_STATUS",
  AzelEphemerisTimeRangeInvalid: "AZEL_EPHEMERIS_TIME_RANGE_INVALID",
} as const;
export type FailureCode = (typeof FailureCode)[keyof typeof FailureCode] | (string & {});

export const failureCodeSchema: EnumSchema<FailureCode> = s.enumOf<FailureCode>(FailureCode);

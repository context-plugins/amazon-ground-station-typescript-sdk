import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter ephemerides by type. If not specified, all ephemeris types will be returned. */
export const EphemerisTypeEphemeridesRequest = {
  Tle: "TLE",
  Oem: "OEM",
  AzEl: "AZ_EL",
  ServiceManaged: "SERVICE_MANAGED",
} as const;
export type EphemerisTypeEphemeridesRequest =
  | (typeof EphemerisTypeEphemeridesRequest)[keyof typeof EphemerisTypeEphemeridesRequest]
  | (string & {});

export const ephemerisTypeEphemeridesRequestSchema: EnumSchema<EphemerisTypeEphemeridesRequest> =
  s.enumOf<EphemerisTypeEphemeridesRequest>(EphemerisTypeEphemeridesRequest);

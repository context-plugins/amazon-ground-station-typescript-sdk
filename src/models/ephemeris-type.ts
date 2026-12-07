import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of ephemeris. */
export const EphemerisType = {
  Tle: "TLE",
  Oem: "OEM",
  AzEl: "AZ_EL",
  ServiceManaged: "SERVICE_MANAGED",
} as const;
export type EphemerisType = (typeof EphemerisType)[keyof typeof EphemerisType] | (string & {});

export const ephemerisTypeSchema: EnumSchema<EphemerisType> = s.enumOf<EphemerisType>(EphemerisType);

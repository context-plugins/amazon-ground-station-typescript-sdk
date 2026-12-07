import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Polarization of a spectral Config. Capturing both "RIGHT_HAND" and "LEFT_HAND" polarization
 * requires two separate configs.
 */
export const Polarization = {
  RightHand: "RIGHT_HAND",
  LeftHand: "LEFT_HAND",
  None: "NONE",
} as const;
export type Polarization = (typeof Polarization)[keyof typeof Polarization] | (string & {});

export const polarizationSchema: EnumSchema<Polarization> = s.enumOf<Polarization>(Polarization);

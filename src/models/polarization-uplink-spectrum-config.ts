import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Polarization of an uplink spectral Config. Capturing both "RIGHT_HAND" and "LEFT_HAND"
 * polarization requires two separate configs.
 */
export const PolarizationUplinkSpectrumConfig = {
  RightHand: "RIGHT_HAND",
  LeftHand: "LEFT_HAND",
  None: "NONE",
} as const;
export type PolarizationUplinkSpectrumConfig =
  | (typeof PolarizationUplinkSpectrumConfig)[keyof typeof PolarizationUplinkSpectrumConfig]
  | (string & {});

export const polarizationUplinkSpectrumConfigSchema: EnumSchema<PolarizationUplinkSpectrumConfig> =
  s.enumOf<PolarizationUplinkSpectrumConfig>(PolarizationUplinkSpectrumConfig);

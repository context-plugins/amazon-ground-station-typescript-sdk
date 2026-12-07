import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Frequency bandwidth units. */
export const UnitsFrequencyBandwidth = {
  GHz: "GHz",
  MHz: "MHz",
  KHz: "kHz",
} as const;
export type UnitsFrequencyBandwidth =
  | (typeof UnitsFrequencyBandwidth)[keyof typeof UnitsFrequencyBandwidth]
  | (string & {});

export const unitsFrequencyBandwidthSchema: EnumSchema<UnitsFrequencyBandwidth> =
  s.enumOf<UnitsFrequencyBandwidth>(UnitsFrequencyBandwidth);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frequencyBandwidthSchema, type FrequencyBandwidth } from "./frequency-bandwidth.js";
import { frequencySchema, type Frequency } from "./frequency.js";
import { polarizationSchema, type Polarization } from "./polarization.js";

export type SpectrumConfig = {
  centerFrequency: Frequency;
  bandwidth: FrequencyBandwidth;
  /**
   * Polarization of a spectral Config. Capturing both "RIGHT_HAND" and "LEFT_HAND" polarization
   * requires two separate configs.
   */
  polarization?: Polarization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spectrumConfigSchema: Schema<SpectrumConfig> = s.object<SpectrumConfig>(
  {
    centerFrequency: frequencySchema,
    bandwidth: frequencyBandwidthSchema,
    polarization: s.optional(s.lazy(() => polarizationSchema)),
  },
  { additionalProperties: s.json() },
);

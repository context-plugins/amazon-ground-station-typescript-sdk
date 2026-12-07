import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frequencySchema, type Frequency } from "./frequency.js";
import {
  polarizationUplinkSpectrumConfigSchema,
  type PolarizationUplinkSpectrumConfig,
} from "./polarization-uplink-spectrum-config.js";

export type UplinkSpectrumConfig = {
  centerFrequency: Frequency;
  /**
   * Polarization of an uplink spectral Config. Capturing both "RIGHT_HAND" and "LEFT_HAND"
   * polarization requires two separate configs.
   */
  polarization?: PolarizationUplinkSpectrumConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uplinkSpectrumConfigSchema: Schema<UplinkSpectrumConfig> = s.object<UplinkSpectrumConfig>(
  {
    centerFrequency: frequencySchema,
    polarization: s.optional(s.lazy(() => polarizationUplinkSpectrumConfigSchema)),
  },
  { additionalProperties: s.json() },
);

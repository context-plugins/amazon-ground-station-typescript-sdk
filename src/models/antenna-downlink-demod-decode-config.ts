import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { decodeConfigSchema, type DecodeConfig } from "./decode-config.js";
import { demodulationConfigSchema, type DemodulationConfig } from "./demodulation-config.js";
import { spectrumConfigSchema, type SpectrumConfig } from "./spectrum-config.js";

export type AntennaDownlinkDemodDecodeConfig = {
  spectrumConfig: SpectrumConfig;
  demodulationConfig: DemodulationConfig;
  decodeConfig: DecodeConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const antennaDownlinkDemodDecodeConfigSchema: Schema<AntennaDownlinkDemodDecodeConfig> =
  s.object<AntennaDownlinkDemodDecodeConfig>(
    {
      spectrumConfig: spectrumConfigSchema,
      demodulationConfig: demodulationConfigSchema,
      decodeConfig: decodeConfigSchema,
    },
    { additionalProperties: s.json() },
  );

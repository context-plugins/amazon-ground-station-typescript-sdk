import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spectrumConfigSchema, type SpectrumConfig } from "./spectrum-config.js";

export type AntennaDownlinkConfig = {
  spectrumConfig: SpectrumConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const antennaDownlinkConfigSchema: Schema<AntennaDownlinkConfig> = s.object<AntennaDownlinkConfig>(
  {
    spectrumConfig: spectrumConfigSchema,
  },
  { additionalProperties: s.json() },
);

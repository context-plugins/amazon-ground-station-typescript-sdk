import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eirpSchema, type Eirp } from "./eirp.js";
import { uplinkSpectrumConfigSchema, type UplinkSpectrumConfig } from "./uplink-spectrum-config.js";

export type AntennaUplinkConfig = {
  /** Whether or not uplink transmit is disabled. */
  transmitDisabled?: boolean;
  spectrumConfig: UplinkSpectrumConfig;
  targetEirp: Eirp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const antennaUplinkConfigSchema: Schema<AntennaUplinkConfig> = s.object<AntennaUplinkConfig>(
  {
    transmitDisabled: s.optional(s.boolean()),
    spectrumConfig: uplinkSpectrumConfigSchema,
    targetEirp: eirpSchema,
  },
  { additionalProperties: s.json() },
);

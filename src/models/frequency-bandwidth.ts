import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitsFrequencyBandwidthSchema, type UnitsFrequencyBandwidth } from "./units-frequency-bandwidth.js";

export type FrequencyBandwidth = {
  /**
   * Frequency bandwidth value. AWS Ground Station currently has the following bandwidth
   * limitations: For AntennaDownlinkDemodDecodeconfig, valid values are between 125 kHz to 650 MHz.
   * For AntennaDownlinkconfig, valid values are between 10 kHz to 54 MHz. For AntennaUplinkConfig,
   * valid values are between 10 kHz to 54 MHz.
   */
  value: number;
  /** Frequency bandwidth units. */
  units: UnitsFrequencyBandwidth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frequencyBandwidthSchema: Schema<FrequencyBandwidth> = s.object<FrequencyBandwidth>(
  {
    value: s.float64(),
    units: unitsFrequencyBandwidthSchema,
  },
  { additionalProperties: s.json() },
);

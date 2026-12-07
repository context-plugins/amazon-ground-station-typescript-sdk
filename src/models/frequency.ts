import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitsSchema, type Units } from "./units.js";

export type Frequency = {
  /**
   * Frequency value. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink
   * and 2025 to 2120 MHz for uplink.
   */
  value: number;
  /** Frequency units. */
  units: Units;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frequencySchema: Schema<Frequency> = s.object<Frequency>(
  {
    value: s.float64(),
    units: unitsSchema,
  },
  { additionalProperties: s.json() },
);

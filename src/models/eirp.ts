import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Eirp = {
  /** Value of an EIRP. Valid values are between 20.0 to 50.0 dBW. */
  value: number;
  /** Units of an EIRP. @default "dBW" */
  units?: "dBW";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eirpSchema: Schema<Eirp> = s.object<Eirp>(
  {
    value: s.float64(),
    units: s.defaulted(s.literal("dBW"), "dBW"),
  },
  { additionalProperties: s.json() },
);

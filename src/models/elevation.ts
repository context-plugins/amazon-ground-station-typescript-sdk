import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type Elevation = {
  /** Elevation angle value. */
  value: number;
  /** Elevation angle units. */
  unit: Unit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elevationSchema: Schema<Elevation> = s.object<Elevation>(
  {
    value: s.float64(),
    unit: unitSchema,
  },
  { additionalProperties: s.json() },
);

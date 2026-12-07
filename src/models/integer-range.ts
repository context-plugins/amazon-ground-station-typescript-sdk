import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntegerRange = {
  /** A minimum value. */
  minimum: number;
  /** A maximum value. */
  maximum: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integerRangeSchema: Schema<IntegerRange> = s.object<IntegerRange>(
  {
    minimum: s.int(),
    maximum: s.int(),
  },
  { additionalProperties: s.json() },
);

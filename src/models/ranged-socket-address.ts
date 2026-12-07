import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integerRangeSchema, type IntegerRange } from "./integer-range.js";

export type RangedSocketAddress = {
  /** IPv4 socket address. */
  name: string;
  portRange: IntegerRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangedSocketAddressSchema: Schema<RangedSocketAddress> = s.object<RangedSocketAddress>(
  {
    name: s.string(),
    portRange: integerRangeSchema,
  },
  { additionalProperties: s.json() },
);

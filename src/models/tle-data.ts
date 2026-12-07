import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";

export type TleData = {
  /** First line of two-line element set (TLE) data. */
  tleLine1: string;
  /** Second line of two-line element set (TLE) data. */
  tleLine2: string;
  validTimeRange: TimeRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tleDataSchema: Schema<TleData> = s.object<TleData>(
  {
    tleLine1: s.string(),
    tleLine2: s.string(),
    validTimeRange: timeRangeSchema,
  },
  { additionalProperties: s.json() },
);

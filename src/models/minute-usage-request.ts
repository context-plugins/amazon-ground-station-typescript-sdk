import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MinuteUsageRequest = {
  /** The month being requested, with a value of 1-12. */
  month: number;
  /** The year being requested, in the format of YYYY. */
  year: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const minuteUsageRequestSchema: Schema<MinuteUsageRequest> = s.object<MinuteUsageRequest>(
  {
    month: s.int(),
    year: s.int(),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Iso8601TimeRange = {
  /**
   * Start time in ISO 8601 format in Coordinated Universal Time (UTC). Example:
   * 2026-11-15T10:28:48.000Z
   */
  startTime: string;
  /**
   * End time in ISO 8601 format in Coordinated Universal Time (UTC). Example:
   * 2024-01-15T12:00:00.000Z
   */
  endTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iso8601TimeRangeSchema: Schema<Iso8601TimeRange> = s.object<Iso8601TimeRange>(
  {
    startTime: s.string(),
    endTime: s.string(),
  },
  { additionalProperties: s.json() },
);

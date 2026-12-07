import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iso8601TimeRangeSchema, type Iso8601TimeRange } from "./iso8601-time-range.js";
import { timeAzElSchema, type TimeAzEl } from "./time-az-el.js";

export type AzElSegment = {
  /**
   * The reference time for this segment in ISO 8601 format in Coordinated Universal Time (UTC). All
   * time values within the segment's AzElSegment$azElList are specified as offsets in atomic
   * seconds from this reference epoch. Example: 2024-01-15T12:00:00.000Z
   */
  referenceEpoch: string;
  validTimeRange: Iso8601TimeRange;
  /**
   * List of time-tagged azimuth elevation data points. Must contain at least five points to support
   * 4th order Lagrange interpolation. Points must be in chronological order with no duplicates.
   */
  azElList: TimeAzEl[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azElSegmentSchema: Schema<AzElSegment> = s.object<AzElSegment>(
  {
    referenceEpoch: s.string(),
    validTimeRange: iso8601TimeRangeSchema,
    azElList: s.array(s.lazy(() => timeAzElSchema)),
  },
  { additionalProperties: s.json() },
);

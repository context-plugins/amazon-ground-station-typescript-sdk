import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { angleUnitSchema, type AngleUnit } from "./angle-unit.js";
import { azElSegmentSchema, type AzElSegment } from "./az-el-segment.js";

export type AzElSegments = {
  /**
   * The unit of measure for azimuth and elevation angles. All angles in all segments must use the
   * same unit.
   */
  angleUnit: AngleUnit;
  /**
   * List of azimuth elevation segments. Must contain between 1 and 100 segments. Segments must be
   * in chronological order with no overlaps.
   */
  azElSegmentList: AzElSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azElSegmentsSchema: Schema<AzElSegments> = s.object<AzElSegments>(
  {
    angleUnit: angleUnitSchema,
    azElSegmentList: s.array(s.lazy(() => azElSegmentSchema)),
  },
  { additionalProperties: s.json() },
);

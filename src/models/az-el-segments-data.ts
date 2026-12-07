import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { azElSegmentsSchema, type AzElSegments } from "./az-el-segments.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

/** Exactly one member is set. */
export type AzElSegmentsData = {
  s3Object?: S3Object;
  azElData?: AzElSegments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azElSegmentsDataSchema: Schema<AzElSegmentsData> = s.object<AzElSegmentsData>(
  {
    s3Object: s.optional(s.lazy(() => s3ObjectSchema)),
    azElData: s.optional(s.lazy(() => azElSegmentsSchema)),
  },
  { additionalProperties: s.json() },
);

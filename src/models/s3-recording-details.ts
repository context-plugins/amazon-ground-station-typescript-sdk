import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3RecordingDetails = {
  /** ARN of the bucket used. */
  bucketArn?: string;
  /** Key template used for the S3 Recording Configuration */
  keyTemplate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3RecordingDetailsSchema: Schema<S3RecordingDetails> = s.object<S3RecordingDetails>(
  {
    bucketArn: s.optional(s.string()),
    keyTemplate: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

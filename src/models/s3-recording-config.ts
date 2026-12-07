import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3RecordingConfig = {
  /** ARN of the bucket to record to. */
  bucketArn: string;
  /** ARN of the role Ground Station assumes to write data to the bucket. */
  roleArn: string;
  /** S3 Key prefix to prefice data files. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3RecordingConfigSchema: Schema<S3RecordingConfig> = s.object<S3RecordingConfig>(
  {
    bucketArn: s.string(),
    roleArn: s.string(),
    prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisDataStreamData = {
  /** ARN of the IAM Role used by AWS Ground Station to deliver telemetry. */
  kinesisRoleArn: string;
  /** ARN of the Kinesis Data Stream to deliver telemetry to. */
  kinesisDataStreamArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisDataStreamDataSchema: Schema<KinesisDataStreamData> = s.object<KinesisDataStreamData>(
  {
    kinesisRoleArn: s.string(),
    kinesisDataStreamArn: s.string(),
  },
  { additionalProperties: s.json() },
);

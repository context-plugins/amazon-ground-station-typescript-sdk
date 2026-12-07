import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kinesisDataStreamDataSchema, type KinesisDataStreamData } from "./kinesis-data-stream-data.js";

/** Exactly one member is set. */
export type TelemetrySinkData = {
  kinesisDataStreamData?: KinesisDataStreamData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telemetrySinkDataSchema: Schema<TelemetrySinkData> = s.object<TelemetrySinkData>(
  {
    kinesisDataStreamData: s.optional(s.lazy(() => kinesisDataStreamDataSchema)),
  },
  { additionalProperties: s.json() },
);

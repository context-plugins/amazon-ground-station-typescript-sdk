import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { telemetrySinkDataSchema, type TelemetrySinkData } from "./telemetry-sink-data.js";

export type TelemetrySinkConfig = {
  /** The type of telemetry sink. @default "KINESIS_DATA_STREAM" */
  telemetrySinkType?: "KINESIS_DATA_STREAM";
  /** Exactly one member is set. */
  telemetrySinkData: TelemetrySinkData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telemetrySinkConfigSchema: Schema<TelemetrySinkConfig> = s.object<TelemetrySinkConfig>(
  {
    telemetrySinkType: s.defaulted(s.literal("KINESIS_DATA_STREAM"), "KINESIS_DATA_STREAM"),
    telemetrySinkData: telemetrySinkDataSchema,
  },
  { additionalProperties: s.json() },
);

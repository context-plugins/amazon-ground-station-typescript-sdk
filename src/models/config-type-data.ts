import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { antennaDownlinkConfigSchema, type AntennaDownlinkConfig } from "./antenna-downlink-config.js";
import {
  antennaDownlinkDemodDecodeConfigSchema,
  type AntennaDownlinkDemodDecodeConfig,
} from "./antenna-downlink-demod-decode-config.js";
import { antennaUplinkConfigSchema, type AntennaUplinkConfig } from "./antenna-uplink-config.js";
import { dataflowEndpointConfigSchema, type DataflowEndpointConfig } from "./dataflow-endpoint-config.js";
import { s3RecordingConfigSchema, type S3RecordingConfig } from "./s3-recording-config.js";
import { telemetrySinkConfigSchema, type TelemetrySinkConfig } from "./telemetry-sink-config.js";
import { trackingConfigSchema, type TrackingConfig } from "./tracking-config.js";
import { uplinkEchoConfigSchema, type UplinkEchoConfig } from "./uplink-echo-config.js";

/** Exactly one member is set. */
export type ConfigTypeData = {
  antennaDownlinkConfig?: AntennaDownlinkConfig;
  trackingConfig?: TrackingConfig;
  dataflowEndpointConfig?: DataflowEndpointConfig;
  antennaDownlinkDemodDecodeConfig?: AntennaDownlinkDemodDecodeConfig;
  antennaUplinkConfig?: AntennaUplinkConfig;
  uplinkEchoConfig?: UplinkEchoConfig;
  s3RecordingConfig?: S3RecordingConfig;
  telemetrySinkConfig?: TelemetrySinkConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configTypeDataSchema: Schema<ConfigTypeData> = s.object<ConfigTypeData>(
  {
    antennaDownlinkConfig: s.optional(s.lazy(() => antennaDownlinkConfigSchema)),
    trackingConfig: s.optional(s.lazy(() => trackingConfigSchema)),
    dataflowEndpointConfig: s.optional(s.lazy(() => dataflowEndpointConfigSchema)),
    antennaDownlinkDemodDecodeConfig: s.optional(s.lazy(() => antennaDownlinkDemodDecodeConfigSchema)),
    antennaUplinkConfig: s.optional(s.lazy(() => antennaUplinkConfigSchema)),
    uplinkEchoConfig: s.optional(s.lazy(() => uplinkEchoConfigSchema)),
    s3RecordingConfig: s.optional(s.lazy(() => s3RecordingConfigSchema)),
    telemetrySinkConfig: s.optional(s.lazy(() => telemetrySinkConfigSchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConfigTypeVariantFzpmzj = {
  AntennaDownlink: "antenna-downlink",
  AntennaDownlinkDemodDecode: "antenna-downlink-demod-decode",
  Tracking: "tracking",
  DataflowEndpoint: "dataflow-endpoint",
  AntennaUplink: "antenna-uplink",
  UplinkEcho: "uplink-echo",
  S3Recording: "s3-recording",
  TelemetrySink: "telemetry-sink",
} as const;
export type ConfigTypeVariantFzpmzj =
  | (typeof ConfigTypeVariantFzpmzj)[keyof typeof ConfigTypeVariantFzpmzj]
  | (string & {});

export const configTypeVariantFzpmzjSchema: EnumSchema<ConfigTypeVariantFzpmzj> =
  s.enumOf<ConfigTypeVariantFzpmzj>(ConfigTypeVariantFzpmzj);

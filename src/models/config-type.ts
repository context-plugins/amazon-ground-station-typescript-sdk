import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of a Config. */
export const ConfigType = {
  AntennaDownlink: "antenna-downlink",
  AntennaDownlinkDemodDecode: "antenna-downlink-demod-decode",
  Tracking: "tracking",
  DataflowEndpoint: "dataflow-endpoint",
  AntennaUplink: "antenna-uplink",
  UplinkEcho: "uplink-echo",
  S3Recording: "s3-recording",
  TelemetrySink: "telemetry-sink",
} as const;
export type ConfigType = (typeof ConfigType)[keyof typeof ConfigType] | (string & {});

export const configTypeSchema: EnumSchema<ConfigType> = s.enumOf<ConfigType>(ConfigType);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusComponentStatusDataSchema,
  type StatusComponentStatusData,
} from "./status-component-status-data.js";

export type ComponentStatusData = {
  /** The Component type. */
  componentType: string;
  /** Capability ARN of the component. */
  capabilityArn: string;
  /** Component status. */
  status: StatusComponentStatusData;
  /** Bytes sent by the component. */
  bytesSent?: number;
  /** Bytes received by the component. */
  bytesReceived?: number;
  /** Packets dropped by component. */
  packetsDropped?: number;
  /** Dataflow UUID associated with the component. */
  dataflowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentStatusDataSchema: Schema<ComponentStatusData> = s.object<ComponentStatusData>(
  {
    componentType: s.string(),
    capabilityArn: s.string(),
    status: statusComponentStatusDataSchema,
    bytesSent: s.optional(s.int()),
    bytesReceived: s.optional(s.int()),
    packetsDropped: s.optional(s.int()),
    dataflowId: s.string(),
  },
  { additionalProperties: s.json() },
);

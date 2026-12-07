import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataflowEndpointConfig = {
  /** Name of a dataflow endpoint. */
  dataflowEndpointName: string;
  /** Region of a dataflow endpoint. */
  dataflowEndpointRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataflowEndpointConfigSchema: Schema<DataflowEndpointConfig> = s.object<DataflowEndpointConfig>(
  {
    dataflowEndpointName: s.string(),
    dataflowEndpointRegion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

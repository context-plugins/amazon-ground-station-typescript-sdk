import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataflowEndpointGroupIdResponse = {
  /** UUID of a dataflow endpoint group. */
  dataflowEndpointGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataflowEndpointGroupIdResponseSchema: Schema<DataflowEndpointGroupIdResponse> =
  s.object<DataflowEndpointGroupIdResponse>(
    {
      dataflowEndpointGroupId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataflowEndpointListItem = {
  /** UUID of a dataflow endpoint group. */
  dataflowEndpointGroupId?: string;
  /** ARN of a dataflow endpoint group. */
  dataflowEndpointGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataflowEndpointListItemSchema: Schema<DataflowEndpointListItem> =
  s.object<DataflowEndpointListItem>(
    {
      dataflowEndpointGroupId: s.optional(s.string()),
      dataflowEndpointGroupArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointDetailsSchema, type EndpointDetails } from "./endpoint-details.js";

export type DataflowEndpointGroupRequest = {
  /**
   * Endpoint details of each endpoint in the dataflow endpoint group. All dataflow endpoints within
   * a single dataflow endpoint group must be of the same type. You cannot mix AWS Ground Station
   * Agent endpoints with Dataflow endpoints in the same group. If your use case requires both types
   * of endpoints, you must create separate dataflow endpoint groups for each type.
   */
  endpointDetails: EndpointDetails[];
  /** Tags of a dataflow endpoint group. */
  tags?: Record<string, string>;
  /**
   * Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint
   * Group will be in a PREPASS state. A Ground Station Dataflow Endpoint Group State Change event
   * will be emitted when the Dataflow Endpoint Group enters and exits the PREPASS state.
   */
  contactPrePassDurationSeconds?: number;
  /**
   * Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint
   * Group will be in a POSTPASS state. A Ground Station Dataflow Endpoint Group State Change event
   * will be emitted when the Dataflow Endpoint Group enters and exits the POSTPASS state.
   */
  contactPostPassDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataflowEndpointGroupRequestSchema: Schema<DataflowEndpointGroupRequest> =
  s.object<DataflowEndpointGroupRequest>(
    {
      endpointDetails: s.array(s.lazy(() => endpointDetailsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      contactPrePassDurationSeconds: s.optional(s.int()),
      contactPostPassDurationSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

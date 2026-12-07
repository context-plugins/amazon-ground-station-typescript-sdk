import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createEndpointDetailsSchema, type CreateEndpointDetails } from "./create-endpoint-details.js";

export type DataflowEndpointGroupV2Request = {
  /** Dataflow endpoint group's endpoint definitions */
  endpoints: CreateEndpointDetails[];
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
  /** Tags of a V2 dataflow endpoint group. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataflowEndpointGroupV2RequestSchema: Schema<DataflowEndpointGroupV2Request> =
  s.object<DataflowEndpointGroupV2Request>(
    {
      endpoints: s.array(s.lazy(() => createEndpointDetailsSchema)),
      contactPrePassDurationSeconds: s.optional(s.int()),
      contactPostPassDurationSeconds: s.optional(s.int()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );

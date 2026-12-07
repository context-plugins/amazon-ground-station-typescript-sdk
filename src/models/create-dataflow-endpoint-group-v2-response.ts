import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDataflowEndpointGroupV2Response = {
  /** Dataflow endpoint group ID */
  dataflowEndpointGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataflowEndpointGroupV2ResponseSchema: Schema<CreateDataflowEndpointGroupV2Response> =
  s.object<CreateDataflowEndpointGroupV2Response>(
    {
      dataflowEndpointGroupId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

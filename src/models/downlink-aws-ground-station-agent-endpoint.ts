import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { downlinkDataflowDetailsSchema, type DownlinkDataflowDetails } from "./downlink-dataflow-details.js";

export type DownlinkAwsGroundStationAgentEndpoint = {
  /** Downlink dataflow endpoint name */
  name: string;
  /** Exactly one member is set. */
  dataflowDetails: DownlinkDataflowDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const downlinkAwsGroundStationAgentEndpointSchema: Schema<DownlinkAwsGroundStationAgentEndpoint> =
  s.object<DownlinkAwsGroundStationAgentEndpoint>(
    {
      name: s.string(),
      dataflowDetails: downlinkDataflowDetailsSchema,
    },
    { additionalProperties: s.json() },
  );

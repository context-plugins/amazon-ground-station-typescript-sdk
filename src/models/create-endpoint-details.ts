import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  downlinkAwsGroundStationAgentEndpointSchema,
  type DownlinkAwsGroundStationAgentEndpoint,
} from "./downlink-aws-ground-station-agent-endpoint.js";
import {
  uplinkAwsGroundStationAgentEndpointSchema,
  type UplinkAwsGroundStationAgentEndpoint,
} from "./uplink-aws-ground-station-agent-endpoint.js";

/** Exactly one member is set. */
export type CreateEndpointDetails = {
  uplinkAwsGroundStationAgentEndpoint?: UplinkAwsGroundStationAgentEndpoint;
  downlinkAwsGroundStationAgentEndpoint?: DownlinkAwsGroundStationAgentEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEndpointDetailsSchema: Schema<CreateEndpointDetails> = s.object<CreateEndpointDetails>(
  {
    uplinkAwsGroundStationAgentEndpoint: s.optional(s.lazy(() => uplinkAwsGroundStationAgentEndpointSchema)),
    downlinkAwsGroundStationAgentEndpoint: s.optional(
      s.lazy(() => downlinkAwsGroundStationAgentEndpointSchema),
    ),
  },
  { additionalProperties: s.json() },
);

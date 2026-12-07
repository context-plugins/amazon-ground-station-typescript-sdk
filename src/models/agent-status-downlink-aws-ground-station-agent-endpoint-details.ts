import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the agent associated with the downlink dataflow endpoint */
export const AgentStatusDownlinkAwsGroundStationAgentEndpointDetails = {
  Success: "SUCCESS",
  Failed: "FAILED",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type AgentStatusDownlinkAwsGroundStationAgentEndpointDetails =
  | (typeof AgentStatusDownlinkAwsGroundStationAgentEndpointDetails)[keyof typeof AgentStatusDownlinkAwsGroundStationAgentEndpointDetails]
  | (string & {});

export const agentStatusDownlinkAwsGroundStationAgentEndpointDetailsSchema: EnumSchema<AgentStatusDownlinkAwsGroundStationAgentEndpointDetails> =
  s.enumOf<AgentStatusDownlinkAwsGroundStationAgentEndpointDetails>(
    AgentStatusDownlinkAwsGroundStationAgentEndpointDetails,
  );

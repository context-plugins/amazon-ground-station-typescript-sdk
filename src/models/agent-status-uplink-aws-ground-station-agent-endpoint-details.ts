import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the agent associated with the uplink dataflow endpoint */
export const AgentStatusUplinkAwsGroundStationAgentEndpointDetails = {
  Success: "SUCCESS",
  Failed: "FAILED",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type AgentStatusUplinkAwsGroundStationAgentEndpointDetails =
  | (typeof AgentStatusUplinkAwsGroundStationAgentEndpointDetails)[keyof typeof AgentStatusUplinkAwsGroundStationAgentEndpointDetails]
  | (string & {});

export const agentStatusUplinkAwsGroundStationAgentEndpointDetailsSchema: EnumSchema<AgentStatusUplinkAwsGroundStationAgentEndpointDetails> =
  s.enumOf<AgentStatusUplinkAwsGroundStationAgentEndpointDetails>(
    AgentStatusUplinkAwsGroundStationAgentEndpointDetails,
  );

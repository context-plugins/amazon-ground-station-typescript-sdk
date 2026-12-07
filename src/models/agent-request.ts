import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentDetailsSchema, type AgentDetails } from "./agent-details.js";
import { discoveryDataSchema, type DiscoveryData } from "./discovery-data.js";

export type AgentRequest = {
  discoveryData: DiscoveryData;
  agentDetails: AgentDetails;
  /** Tags assigned to an Agent. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentRequestSchema: Schema<AgentRequest> = s.object<AgentRequest>(
  {
    discoveryData: discoveryDataSchema,
    agentDetails: agentDetailsSchema,
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);

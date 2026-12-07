import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusUplinkAwsGroundStationAgentEndpointDetailsSchema,
  type AgentStatusUplinkAwsGroundStationAgentEndpointDetails,
} from "./agent-status-uplink-aws-ground-station-agent-endpoint-details.js";
import {
  auditResultsUplinkAwsGroundStationAgentEndpointDetailsSchema,
  type AuditResultsUplinkAwsGroundStationAgentEndpointDetails,
} from "./audit-results-uplink-aws-ground-station-agent-endpoint-details.js";
import { uplinkDataflowDetailsSchema, type UplinkDataflowDetails } from "./uplink-dataflow-details.js";

export type UplinkAwsGroundStationAgentEndpointDetails = {
  /** Uplink dataflow endpoint name */
  name: string;
  /** Exactly one member is set. */
  dataflowDetails: UplinkDataflowDetails;
  /** Status of the agent associated with the uplink dataflow endpoint */
  agentStatus?: AgentStatusUplinkAwsGroundStationAgentEndpointDetails;
  /** Health audit results for the uplink dataflow endpoint */
  auditResults?: AuditResultsUplinkAwsGroundStationAgentEndpointDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uplinkAwsGroundStationAgentEndpointDetailsSchema: Schema<UplinkAwsGroundStationAgentEndpointDetails> =
  s.object<UplinkAwsGroundStationAgentEndpointDetails>(
    {
      name: s.string(),
      dataflowDetails: uplinkDataflowDetailsSchema,
      agentStatus: s.optional(s.lazy(() => agentStatusUplinkAwsGroundStationAgentEndpointDetailsSchema)),
      auditResults: s.optional(s.lazy(() => auditResultsUplinkAwsGroundStationAgentEndpointDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );

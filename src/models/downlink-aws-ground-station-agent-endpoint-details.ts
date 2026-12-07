import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusDownlinkAwsGroundStationAgentEndpointDetailsSchema,
  type AgentStatusDownlinkAwsGroundStationAgentEndpointDetails,
} from "./agent-status-downlink-aws-ground-station-agent-endpoint-details.js";
import {
  auditResultsDownlinkAwsGroundStationAgentEndpointDetailsSchema,
  type AuditResultsDownlinkAwsGroundStationAgentEndpointDetails,
} from "./audit-results-downlink-aws-ground-station-agent-endpoint-details.js";
import { downlinkDataflowDetailsSchema, type DownlinkDataflowDetails } from "./downlink-dataflow-details.js";

export type DownlinkAwsGroundStationAgentEndpointDetails = {
  /** Downlink dataflow endpoint name */
  name: string;
  /** Exactly one member is set. */
  dataflowDetails: DownlinkDataflowDetails;
  /** Status of the agent associated with the downlink dataflow endpoint */
  agentStatus?: AgentStatusDownlinkAwsGroundStationAgentEndpointDetails;
  /** Health audit results for the downlink dataflow endpoint */
  auditResults?: AuditResultsDownlinkAwsGroundStationAgentEndpointDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const downlinkAwsGroundStationAgentEndpointDetailsSchema: Schema<DownlinkAwsGroundStationAgentEndpointDetails> =
  s.object<DownlinkAwsGroundStationAgentEndpointDetails>(
    {
      name: s.string(),
      dataflowDetails: downlinkDataflowDetailsSchema,
      agentStatus: s.optional(s.lazy(() => agentStatusDownlinkAwsGroundStationAgentEndpointDetailsSchema)),
      auditResults: s.optional(s.lazy(() => auditResultsDownlinkAwsGroundStationAgentEndpointDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );

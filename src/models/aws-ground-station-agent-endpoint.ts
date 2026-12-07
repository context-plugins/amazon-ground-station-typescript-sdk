import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentStatusSchema, type AgentStatus } from "./agent-status.js";
import { auditResultsSchema, type AuditResults } from "./audit-results.js";
import { connectionDetailsSchema, type ConnectionDetails } from "./connection-details.js";
import { rangedConnectionDetailsSchema, type RangedConnectionDetails } from "./ranged-connection-details.js";

export type AwsGroundStationAgentEndpoint = {
  /**
   * Name string associated with AgentEndpoint. Used as a human-readable identifier for
   * AgentEndpoint.
   */
  name: string;
  egressAddress: ConnectionDetails;
  ingressAddress: RangedConnectionDetails;
  /** The status of AgentEndpoint. */
  agentStatus?: AgentStatus;
  /** The results of the audit. */
  auditResults?: AuditResults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsGroundStationAgentEndpointSchema: Schema<AwsGroundStationAgentEndpoint> =
  s.object<AwsGroundStationAgentEndpoint>(
    {
      name: s.string(),
      egressAddress: connectionDetailsSchema,
      ingressAddress: rangedConnectionDetailsSchema,
      agentStatus: s.optional(s.lazy(() => agentStatusSchema)),
      auditResults: s.optional(s.lazy(() => auditResultsSchema)),
    },
    { additionalProperties: s.json() },
  );

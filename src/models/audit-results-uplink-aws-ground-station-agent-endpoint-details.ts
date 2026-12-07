import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Health audit results for the uplink dataflow endpoint */
export const AuditResultsUplinkAwsGroundStationAgentEndpointDetails = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type AuditResultsUplinkAwsGroundStationAgentEndpointDetails =
  | (typeof AuditResultsUplinkAwsGroundStationAgentEndpointDetails)[keyof typeof AuditResultsUplinkAwsGroundStationAgentEndpointDetails]
  | (string & {});

export const auditResultsUplinkAwsGroundStationAgentEndpointDetailsSchema: EnumSchema<AuditResultsUplinkAwsGroundStationAgentEndpointDetails> =
  s.enumOf<AuditResultsUplinkAwsGroundStationAgentEndpointDetails>(
    AuditResultsUplinkAwsGroundStationAgentEndpointDetails,
  );

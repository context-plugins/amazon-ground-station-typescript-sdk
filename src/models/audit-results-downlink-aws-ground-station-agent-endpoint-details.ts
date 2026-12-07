import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Health audit results for the downlink dataflow endpoint */
export const AuditResultsDownlinkAwsGroundStationAgentEndpointDetails = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type AuditResultsDownlinkAwsGroundStationAgentEndpointDetails =
  | (typeof AuditResultsDownlinkAwsGroundStationAgentEndpointDetails)[keyof typeof AuditResultsDownlinkAwsGroundStationAgentEndpointDetails]
  | (string & {});

export const auditResultsDownlinkAwsGroundStationAgentEndpointDetailsSchema: EnumSchema<AuditResultsDownlinkAwsGroundStationAgentEndpointDetails> =
  s.enumOf<AuditResultsDownlinkAwsGroundStationAgentEndpointDetails>(
    AuditResultsDownlinkAwsGroundStationAgentEndpointDetails,
  );

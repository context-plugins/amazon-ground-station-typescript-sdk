import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsGroundStationAgentEndpointSchema,
  type AwsGroundStationAgentEndpoint,
} from "./aws-ground-station-agent-endpoint.js";
import { dataflowEndpointSchema, type DataflowEndpoint } from "./dataflow-endpoint.js";
import {
  downlinkAwsGroundStationAgentEndpointDetailsSchema,
  type DownlinkAwsGroundStationAgentEndpointDetails,
} from "./downlink-aws-ground-station-agent-endpoint-details.js";
import { healthReasonSchema, type HealthReason } from "./health-reason.js";
import { healthStatusSchema, type HealthStatus } from "./health-status.js";
import { securityDetailsSchema, type SecurityDetails } from "./security-details.js";
import {
  uplinkAwsGroundStationAgentEndpointDetailsSchema,
  type UplinkAwsGroundStationAgentEndpointDetails,
} from "./uplink-aws-ground-station-agent-endpoint-details.js";

export type EndpointDetails = {
  securityDetails?: SecurityDetails;
  endpoint?: DataflowEndpoint;
  awsGroundStationAgentEndpoint?: AwsGroundStationAgentEndpoint;
  uplinkAwsGroundStationAgentEndpoint?: UplinkAwsGroundStationAgentEndpointDetails;
  downlinkAwsGroundStationAgentEndpoint?: DownlinkAwsGroundStationAgentEndpointDetails;
  /**
   * A dataflow endpoint health status. This field is ignored when calling
   * CreateDataflowEndpointGroup.
   */
  healthStatus?: HealthStatus;
  /**
   * Health reasons for a dataflow endpoint. This field is ignored when calling
   * CreateDataflowEndpointGroup.
   */
  healthReasons?: HealthReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointDetailsSchema: Schema<EndpointDetails> = s.object<EndpointDetails>(
  {
    securityDetails: s.optional(s.lazy(() => securityDetailsSchema)),
    endpoint: s.optional(s.lazy(() => dataflowEndpointSchema)),
    awsGroundStationAgentEndpoint: s.optional(s.lazy(() => awsGroundStationAgentEndpointSchema)),
    uplinkAwsGroundStationAgentEndpoint: s.optional(
      s.lazy(() => uplinkAwsGroundStationAgentEndpointDetailsSchema),
    ),
    downlinkAwsGroundStationAgentEndpoint: s.optional(
      s.lazy(() => downlinkAwsGroundStationAgentEndpointDetailsSchema),
    ),
    healthStatus: s.optional(s.lazy(() => healthStatusSchema)),
    healthReasons: s.optional(s.array(s.lazy(() => healthReasonSchema))),
  },
  { additionalProperties: s.json() },
);

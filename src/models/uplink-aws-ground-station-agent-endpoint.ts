import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uplinkDataflowDetailsSchema, type UplinkDataflowDetails } from "./uplink-dataflow-details.js";

export type UplinkAwsGroundStationAgentEndpoint = {
  /** Uplink dataflow endpoint name */
  name: string;
  /** Exactly one member is set. */
  dataflowDetails: UplinkDataflowDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uplinkAwsGroundStationAgentEndpointSchema: Schema<UplinkAwsGroundStationAgentEndpoint> =
  s.object<UplinkAwsGroundStationAgentEndpoint>(
    {
      name: s.string(),
      dataflowDetails: uplinkDataflowDetailsSchema,
    },
    { additionalProperties: s.json() },
  );

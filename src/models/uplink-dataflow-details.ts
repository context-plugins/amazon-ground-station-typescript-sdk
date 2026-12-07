import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uplinkConnectionDetailsSchema, type UplinkConnectionDetails } from "./uplink-connection-details.js";

/** Exactly one member is set. */
export type UplinkDataflowDetails = {
  agentConnectionDetails?: UplinkConnectionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uplinkDataflowDetailsSchema: Schema<UplinkDataflowDetails> = s.object<UplinkDataflowDetails>(
  {
    agentConnectionDetails: s.optional(s.lazy(() => uplinkConnectionDetailsSchema)),
  },
  { additionalProperties: s.json() },
);

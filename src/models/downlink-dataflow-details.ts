import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  downlinkConnectionDetailsSchema,
  type DownlinkConnectionDetails,
} from "./downlink-connection-details.js";

/** Exactly one member is set. */
export type DownlinkDataflowDetails = {
  agentConnectionDetails?: DownlinkConnectionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const downlinkDataflowDetailsSchema: Schema<DownlinkDataflowDetails> =
  s.object<DownlinkDataflowDetails>(
    {
      agentConnectionDetails: s.optional(s.lazy(() => downlinkConnectionDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );

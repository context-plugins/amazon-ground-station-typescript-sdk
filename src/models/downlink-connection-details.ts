import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionDetailsSchema, type ConnectionDetails } from "./connection-details.js";
import { rangedConnectionDetailsSchema, type RangedConnectionDetails } from "./ranged-connection-details.js";

export type DownlinkConnectionDetails = {
  agentIpAndPortAddress: RangedConnectionDetails;
  egressAddressAndPort: ConnectionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const downlinkConnectionDetailsSchema: Schema<DownlinkConnectionDetails> =
  s.object<DownlinkConnectionDetails>(
    {
      agentIpAndPortAddress: rangedConnectionDetailsSchema,
      egressAddressAndPort: connectionDetailsSchema,
    },
    { additionalProperties: s.json() },
  );

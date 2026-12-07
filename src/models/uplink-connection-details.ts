import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionDetailsSchema, type ConnectionDetails } from "./connection-details.js";
import { rangedConnectionDetailsSchema, type RangedConnectionDetails } from "./ranged-connection-details.js";

export type UplinkConnectionDetails = {
  ingressAddressAndPort: ConnectionDetails;
  agentIpAndPortAddress: RangedConnectionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uplinkConnectionDetailsSchema: Schema<UplinkConnectionDetails> =
  s.object<UplinkConnectionDetails>(
    {
      ingressAddressAndPort: connectionDetailsSchema,
      agentIpAndPortAddress: rangedConnectionDetailsSchema,
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiscoveryData = {
  /** List of public IP addresses to associate with agent. */
  publicIpAddresses: string[];
  /** List of private IP addresses to associate with agent. */
  privateIpAddresses: string[];
  /** List of capabilities to associate with agent. */
  capabilityArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoveryDataSchema: Schema<DiscoveryData> = s.object<DiscoveryData>(
  {
    publicIpAddresses: s.array(s.string()),
    privateIpAddresses: s.array(s.string()),
    capabilityArns: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);

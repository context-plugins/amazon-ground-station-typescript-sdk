import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterAgentResponse = {
  /** UUID of registered agent. */
  agentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerAgentResponseSchema: Schema<RegisterAgentResponse> = s.object<RegisterAgentResponse>(
  {
    agentId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAgentStatusResponse = {
  /** UUID of updated agent. */
  agentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAgentStatusResponseSchema: Schema<UpdateAgentStatusResponse> =
  s.object<UpdateAgentStatusResponse>(
    {
      agentId: s.string(),
    },
    { additionalProperties: s.json() },
  );

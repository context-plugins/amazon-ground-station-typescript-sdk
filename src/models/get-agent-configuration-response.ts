import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAgentConfigurationResponse = {
  /** UUID of agent. */
  agentId?: string;
  /** Tasking document for agent. */
  taskingDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentConfigurationResponseSchema: Schema<GetAgentConfigurationResponse> =
  s.object<GetAgentConfigurationResponse>(
    {
      agentId: s.optional(s.string()),
      taskingDocument: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

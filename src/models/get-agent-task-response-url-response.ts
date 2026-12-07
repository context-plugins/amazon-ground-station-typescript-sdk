import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAgentTaskResponseUrlResponse = {
  /** UUID of the agent. */
  agentId: string;
  /** GUID of the agent task. */
  taskId: string;
  /** Presigned URL for uploading agent task response logs. */
  presignedLogUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentTaskResponseUrlResponseSchema: Schema<GetAgentTaskResponseUrlResponse> =
  s.object<GetAgentTaskResponseUrlResponse>(
    {
      agentId: s.string(),
      taskId: s.string(),
      presignedLogUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );

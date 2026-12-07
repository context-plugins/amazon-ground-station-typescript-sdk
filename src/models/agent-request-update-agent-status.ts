import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregateStatusSchema, type AggregateStatus } from "./aggregate-status.js";
import { componentStatusDataSchema, type ComponentStatusData } from "./component-status-data.js";

export type AgentRequestUpdateAgentStatus = {
  /** GUID of agent task. */
  taskId: string;
  aggregateStatus: AggregateStatus;
  /** List of component statuses for agent. */
  componentStatuses: ComponentStatusData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentRequestUpdateAgentStatusSchema: Schema<AgentRequestUpdateAgentStatus> =
  s.object<AgentRequestUpdateAgentStatus>(
    {
      taskId: s.string(),
      aggregateStatus: aggregateStatusSchema,
      componentStatuses: s.array(s.lazy(() => componentStatusDataSchema)),
    },
    { additionalProperties: s.json() },
  );

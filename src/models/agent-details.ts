import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentVersionSchema, type ComponentVersion } from "./component-version.js";

export type AgentDetails = {
  /** Current agent version. */
  agentVersion: string;
  /** ID of EC2 instance agent is running on. */
  instanceId: string;
  /** Type of EC2 instance agent is running on. */
  instanceType: string;
  /**
   * This field should not be used. Use agentCpuCores instead. List of CPU cores reserved for
   * processes other than the agent running on the EC2 instance.
   */
  reservedCpuCores?: number[];
  /** List of CPU cores reserved for the agent. */
  agentCpuCores?: number[];
  /** List of versions being used by agent components. */
  componentVersions: ComponentVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentDetailsSchema: Schema<AgentDetails> = s.object<AgentDetails>(
  {
    agentVersion: s.string(),
    instanceId: s.string(),
    instanceType: s.string(),
    reservedCpuCores: s.optional(s.array(s.int())),
    agentCpuCores: s.optional(s.array(s.int())),
    componentVersions: s.array(s.lazy(() => componentVersionSchema)),
  },
  { additionalProperties: s.json() },
);

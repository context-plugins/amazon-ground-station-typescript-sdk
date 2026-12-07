import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of AgentEndpoint. */
export const AgentStatus = {
  Success: "SUCCESS",
  Failed: "FAILED",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type AgentStatus = (typeof AgentStatus)[keyof typeof AgentStatus] | (string & {});

export const agentStatusSchema: EnumSchema<AgentStatus> = s.enumOf<AgentStatus>(AgentStatus);

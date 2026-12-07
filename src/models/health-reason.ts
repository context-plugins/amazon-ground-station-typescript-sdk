import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const HealthReason = {
  NoRegisteredAgent: "NO_REGISTERED_AGENT",
  InvalidIpOwnership: "INVALID_IP_OWNERSHIP",
  NotAuthorizedToCreateSlr: "NOT_AUTHORIZED_TO_CREATE_SLR",
  UnverifiedIpOwnership: "UNVERIFIED_IP_OWNERSHIP",
  InitializingDataplane: "INITIALIZING_DATAPLANE",
  DataplaneFailure: "DATAPLANE_FAILURE",
  Healthy: "HEALTHY",
} as const;
export type HealthReason = (typeof HealthReason)[keyof typeof HealthReason] | (string & {});

export const healthReasonSchema: EnumSchema<HealthReason> = s.enumOf<HealthReason>(HealthReason);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A dataflow endpoint health status. This field is ignored when calling
 * CreateDataflowEndpointGroup.
 */
export const HealthStatus = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type HealthStatus = (typeof HealthStatus)[keyof typeof HealthStatus] | (string & {});

export const healthStatusSchema: EnumSchema<HealthStatus> = s.enumOf<HealthStatus>(HealthStatus);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The results of the audit. */
export const AuditResults = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type AuditResults = (typeof AuditResults)[keyof typeof AuditResults] | (string & {});

export const auditResultsSchema: EnumSchema<AuditResults> = s.enumOf<AuditResults>(AuditResults);

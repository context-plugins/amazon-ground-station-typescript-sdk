import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Component status. */
export const StatusComponentStatusData = {
  Success: "SUCCESS",
  Failed: "FAILED",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusComponentStatusData =
  | (typeof StatusComponentStatusData)[keyof typeof StatusComponentStatusData]
  | (string & {});

export const statusComponentStatusDataSchema: EnumSchema<StatusComponentStatusData> =
  s.enumOf<StatusComponentStatusData>(StatusComponentStatusData);

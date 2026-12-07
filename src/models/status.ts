import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Aggregate status. */
export const Status = {
  Success: "SUCCESS",
  Failed: "FAILED",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);

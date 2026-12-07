import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusList = {
  Scheduling: "SCHEDULING",
  FailedToSchedule: "FAILED_TO_SCHEDULE",
  Scheduled: "SCHEDULED",
  Cancelled: "CANCELLED",
  AwsCancelled: "AWS_CANCELLED",
  Prepass: "PREPASS",
  Pass: "PASS",
  Postpass: "POSTPASS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Available: "AVAILABLE",
  Cancelling: "CANCELLING",
  AwsFailed: "AWS_FAILED",
} as const;
export type StatusList = (typeof StatusList)[keyof typeof StatusList] | (string & {});

export const statusListSchema: EnumSchema<StatusList> = s.enumOf<StatusList>(StatusList);

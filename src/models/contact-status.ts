import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of a contact. */
export const ContactStatus = {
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
export type ContactStatus = (typeof ContactStatus)[keyof typeof ContactStatus] | (string & {});

export const contactStatusSchema: EnumSchema<ContactStatus> = s.enumOf<ContactStatus>(ContactStatus);

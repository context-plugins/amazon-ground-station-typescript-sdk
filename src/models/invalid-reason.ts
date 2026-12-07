import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reason that an ephemeris failed validation. Appears only when the status is INVALID. */
export const InvalidReason = {
  MetadataInvalid: "METADATA_INVALID",
  TimeRangeInvalid: "TIME_RANGE_INVALID",
  TrajectoryInvalid: "TRAJECTORY_INVALID",
  KmsKeyInvalid: "KMS_KEY_INVALID",
  ValidationError: "VALIDATION_ERROR",
} as const;
export type InvalidReason = (typeof InvalidReason)[keyof typeof InvalidReason] | (string & {});

export const invalidReasonSchema: EnumSchema<InvalidReason> = s.enumOf<InvalidReason>(InvalidReason);

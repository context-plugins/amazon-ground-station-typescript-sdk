import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMinuteUsageResponse = {
  /**
   * Returns whether or not an account has signed up for the reserved minutes pricing plan, specific
   * to the month being requested.
   */
  isReservedMinutesCustomer?: boolean;
  /** Total number of reserved minutes allocated, specific to the month being requested. */
  totalReservedMinuteAllocation?: number;
  /** Upcoming minutes scheduled for an account, specific to the month being requested. */
  upcomingMinutesScheduled?: number;
  /** Total scheduled minutes for an account, specific to the month being requested. */
  totalScheduledMinutes?: number;
  /**
   * Estimated number of minutes remaining for an account, specific to the month being requested.
   */
  estimatedMinutesRemaining?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMinuteUsageResponseSchema: Schema<GetMinuteUsageResponse> = s.object<GetMinuteUsageResponse>(
  {
    isReservedMinutesCustomer: s.optional(s.boolean()),
    totalReservedMinuteAllocation: s.optional(s.int()),
    upcomingMinutesScheduled: s.optional(s.int()),
    totalScheduledMinutes: s.optional(s.int()),
    estimatedMinutesRemaining: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

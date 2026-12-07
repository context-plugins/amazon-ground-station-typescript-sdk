import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trackingOverridesSchema, type TrackingOverrides } from "./tracking-overrides.js";

export type ContactRequest = {
  /** ARN of a mission profile. */
  missionProfileArn: string;
  /** ARN of a satellite */
  satelliteArn?: string;
  /** Start time of a contact in UTC. */
  startTime: string;
  /** End time of a contact in UTC. */
  endTime: string;
  /** Name of a ground station. */
  groundStation: string;
  /** Tags assigned to a contact. */
  tags?: Record<string, string>;
  trackingOverrides?: TrackingOverrides;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactRequestSchema: Schema<ContactRequest> = s.object<ContactRequest>(
  {
    missionProfileArn: s.string(),
    satelliteArn: s.optional(s.string()),
    startTime: s.string(),
    endTime: s.string(),
    groundStation: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    trackingOverrides: s.optional(s.lazy(() => trackingOverridesSchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trackingOverridesSchema, type TrackingOverrides } from "./tracking-overrides.js";

export type ContactVersionsRequest = {
  /**
   * A client token is a unique, case-sensitive string of up to 64 ASCII characters. It is generated
   * by the client to ensure idempotent operations, allowing safe retries without unintended side
   * effects.
   */
  clientToken?: string;
  trackingOverrides?: TrackingOverrides;
  /** ARN of a satellite. */
  satelliteArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactVersionsRequestSchema: Schema<ContactVersionsRequest> = s.object<ContactVersionsRequest>(
  {
    clientToken: s.optional(s.string()),
    trackingOverrides: s.optional(s.lazy(() => trackingOverridesSchema)),
    satelliteArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { programTrackSettingsSchema, type ProgramTrackSettings } from "./program-track-settings.js";

export type TrackingOverrides = {
  /** Exactly one member is set. */
  programTrackSettings?: ProgramTrackSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackingOverridesSchema: Schema<TrackingOverrides> = s.object<TrackingOverrides>(
  {
    programTrackSettings: s.optional(s.lazy(() => programTrackSettingsSchema)),
  },
  { additionalProperties: s.json() },
);

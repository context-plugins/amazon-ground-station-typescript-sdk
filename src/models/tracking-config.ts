import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autotrackSchema, type Autotrack } from "./autotrack.js";

export type TrackingConfig = {
  /** Current setting for autotrack. */
  autotrack: Autotrack;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackingConfigSchema: Schema<TrackingConfig> = s.object<TrackingConfig>(
  {
    autotrack: autotrackSchema,
  },
  { additionalProperties: s.json() },
);

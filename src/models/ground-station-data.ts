import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroundStationData = {
  /** ID of a ground station. */
  groundStationId?: string;
  /** Name of a ground station. */
  groundStationName?: string;
  /** Ground station Region. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groundStationDataSchema: Schema<GroundStationData> = s.object<GroundStationData>(
  {
    groundStationId: s.optional(s.string()),
    groundStationName: s.optional(s.string()),
    region: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

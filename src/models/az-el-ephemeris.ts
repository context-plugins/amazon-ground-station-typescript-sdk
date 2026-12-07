import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { azElSegmentsDataSchema, type AzElSegmentsData } from "./az-el-segments-data.js";

export type AzElEphemeris = {
  /**
   * The ground station name for which you're providing azimuth elevation data. This ephemeris is
   * specific to this ground station and can't be used at other locations.
   */
  groundStation: string;
  /** Exactly one member is set. */
  data: AzElSegmentsData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azElEphemerisSchema: Schema<AzElEphemeris> = s.object<AzElEphemeris>(
  {
    groundStation: s.string(),
    data: azElSegmentsDataSchema,
  },
  { additionalProperties: s.json() },
);

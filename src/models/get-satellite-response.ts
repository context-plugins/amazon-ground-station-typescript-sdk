import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ephemerisMetaDataSchema, type EphemerisMetaData } from "./ephemeris-meta-data.js";

export type GetSatelliteResponse = {
  /** UUID of a satellite. */
  satelliteId?: string;
  /** ARN of a satellite. */
  satelliteArn?: string;
  /** NORAD satellite ID number. */
  noradSatelliteId?: number;
  /** A list of ground stations to which the satellite is on-boarded. */
  groundStations?: string[];
  currentEphemeris?: EphemerisMetaData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSatelliteResponseSchema: Schema<GetSatelliteResponse> = s.object<GetSatelliteResponse>(
  {
    satelliteId: s.optional(s.string()),
    satelliteArn: s.optional(s.string()),
    noradSatelliteId: s.optional(s.int()),
    groundStations: s.optional(s.array(s.string())),
    currentEphemeris: s.optional(s.lazy(() => ephemerisMetaDataSchema)),
    _keysMap: {
      noradSatelliteId: "noradSatelliteID",
    },
  },
  { additionalProperties: s.json() },
);

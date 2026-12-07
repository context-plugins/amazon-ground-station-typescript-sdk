import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceAwsGroundStationSatelliteApiSchema,
  type SourceAwsGroundStationSatelliteApi,
} from "./source-aws-ground-station-satellite-api.js";

export type EphemerisMetaData = {
  /** The EphemerisSource that generated a given ephemeris. */
  source: SourceAwsGroundStationSatelliteApi;
  /**
   * UUID of a customer-provided ephemeris. This field is not populated for default ephemerides from
   * Space Track.
   */
  ephemerisId?: string;
  /**
   * The epoch of a default, ephemeris from Space Track in UTC. This field is not populated for
   * customer-provided ephemerides.
   */
  epoch?: string;
  /**
   * A name string associated with the ephemeris. Used as a human-readable identifier for the
   * ephemeris. A name is only returned for customer-provider ephemerides that have a name
   * associated.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisMetaDataSchema: Schema<EphemerisMetaData> = s.object<EphemerisMetaData>(
  {
    source: sourceAwsGroundStationSatelliteApiSchema,
    ephemerisId: s.optional(s.string()),
    epoch: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

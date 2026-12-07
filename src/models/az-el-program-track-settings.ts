import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AzElProgramTrackSettings = {
  /** Unique identifier of the azimuth elevation ephemeris. */
  ephemerisId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azElProgramTrackSettingsSchema: Schema<AzElProgramTrackSettings> =
  s.object<AzElProgramTrackSettings>(
    {
      ephemerisId: s.string(),
    },
    { additionalProperties: s.json() },
  );

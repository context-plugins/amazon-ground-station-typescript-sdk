import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OemProgramTrackSettings = {
  /** Unique identifier of the OEM ephemeris. */
  ephemerisId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oemProgramTrackSettingsSchema: Schema<OemProgramTrackSettings> =
  s.object<OemProgramTrackSettings>(
    {
      ephemerisId: s.string(),
    },
    { additionalProperties: s.json() },
  );

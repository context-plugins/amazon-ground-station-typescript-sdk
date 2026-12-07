import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  azElProgramTrackSettingsSchema,
  type AzElProgramTrackSettings,
} from "./az-el-program-track-settings.js";
import { oemProgramTrackSettingsSchema, type OemProgramTrackSettings } from "./oem-program-track-settings.js";
import { tleProgramTrackSettingsSchema, type TleProgramTrackSettings } from "./tle-program-track-settings.js";

/** Exactly one member is set. */
export type ProgramTrackSettings = {
  azEl?: AzElProgramTrackSettings;
  oem?: OemProgramTrackSettings;
  tle?: TleProgramTrackSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const programTrackSettingsSchema: Schema<ProgramTrackSettings> = s.object<ProgramTrackSettings>(
  {
    azEl: s.optional(s.lazy(() => azElProgramTrackSettingsSchema)),
    oem: s.optional(s.lazy(() => oemProgramTrackSettingsSchema)),
    tle: s.optional(s.lazy(() => tleProgramTrackSettingsSchema)),
  },
  { additionalProperties: s.json() },
);

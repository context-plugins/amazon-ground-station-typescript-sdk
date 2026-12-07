import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissionProfileIdResponse = {
  /** UUID of a mission profile. */
  missionProfileId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missionProfileIdResponseSchema: Schema<MissionProfileIdResponse> =
  s.object<MissionProfileIdResponse>(
    {
      missionProfileId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

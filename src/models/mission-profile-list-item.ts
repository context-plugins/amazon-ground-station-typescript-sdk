import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissionProfileListItem = {
  /** UUID of a mission profile. */
  missionProfileId?: string;
  /** ARN of a mission profile. */
  missionProfileArn?: string;
  /** Region of a mission profile. */
  region?: string;
  /** Name of a mission profile. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missionProfileListItemSchema: Schema<MissionProfileListItem> = s.object<MissionProfileListItem>(
  {
    missionProfileId: s.optional(s.string()),
    missionProfileArn: s.optional(s.string()),
    region: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

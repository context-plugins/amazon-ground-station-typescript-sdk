import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { missionProfileListItemSchema, type MissionProfileListItem } from "./mission-profile-list-item.js";

export type ListMissionProfilesResponse = {
  /**
   * Next token returned in the response of a previous ListMissionProfiles call. Used to get the
   * next page of results.
   */
  nextToken?: string;
  /** List of mission profiles. */
  missionProfileList?: MissionProfileListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMissionProfilesResponseSchema: Schema<ListMissionProfilesResponse> =
  s.object<ListMissionProfilesResponse>(
    {
      nextToken: s.optional(s.string()),
      missionProfileList: s.optional(s.array(s.lazy(() => missionProfileListItemSchema))),
    },
    { additionalProperties: s.json() },
  );

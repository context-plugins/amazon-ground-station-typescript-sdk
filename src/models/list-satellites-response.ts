import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { satelliteListItemSchema, type SatelliteListItem } from "./satellite-list-item.js";

export type ListSatellitesResponse = {
  /** Next token that can be supplied in the next call to get the next page of satellites. */
  nextToken?: string;
  /** List of satellites. */
  satellites?: SatelliteListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSatellitesResponseSchema: Schema<ListSatellitesResponse> = s.object<ListSatellitesResponse>(
  {
    nextToken: s.optional(s.string()),
    satellites: s.optional(s.array(s.lazy(() => satelliteListItemSchema))),
  },
  { additionalProperties: s.json() },
);

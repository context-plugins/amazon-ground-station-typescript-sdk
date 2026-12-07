import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groundStationDataSchema, type GroundStationData } from "./ground-station-data.js";

export type ListGroundStationsResponse = {
  /** Next token that can be supplied in the next call to get the next page of ground stations. */
  nextToken?: string;
  /** List of ground stations. */
  groundStationList?: GroundStationData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroundStationsResponseSchema: Schema<ListGroundStationsResponse> =
  s.object<ListGroundStationsResponse>(
    {
      nextToken: s.optional(s.string()),
      groundStationList: s.optional(s.array(s.lazy(() => groundStationDataSchema))),
    },
    { additionalProperties: s.json() },
  );

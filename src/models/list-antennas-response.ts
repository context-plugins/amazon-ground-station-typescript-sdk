import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { antennaListItemSchema, type AntennaListItem } from "./antenna-list-item.js";

export type ListAntennasResponse = {
  /** List of antennas. */
  antennaList: AntennaListItem[];
  /**
   * Next token to be used in a subsequent ListAntennas call to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAntennasResponseSchema: Schema<ListAntennasResponse> = s.object<ListAntennasResponse>(
  {
    antennaList: s.array(s.lazy(() => antennaListItemSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

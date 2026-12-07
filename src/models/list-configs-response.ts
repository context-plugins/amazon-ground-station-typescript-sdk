import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configListItemSchema, type ConfigListItem } from "./config-list-item.js";

export type ListConfigsResponse = {
  /**
   * Next token returned in the response of a previous ListConfigs call. Used to get the next page
   * of results.
   */
  nextToken?: string;
  /** List of Config items. */
  configList?: ConfigListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigsResponseSchema: Schema<ListConfigsResponse> = s.object<ListConfigsResponse>(
  {
    nextToken: s.optional(s.string()),
    configList: s.optional(s.array(s.lazy(() => configListItemSchema))),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataflowEndpointListItemSchema,
  type DataflowEndpointListItem,
} from "./dataflow-endpoint-list-item.js";

export type ListDataflowEndpointGroupsResponse = {
  /**
   * Next token returned in the response of a previous ListDataflowEndpointGroups call. Used to get
   * the next page of results.
   */
  nextToken?: string;
  /** A list of dataflow endpoint groups. */
  dataflowEndpointGroupList?: DataflowEndpointListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataflowEndpointGroupsResponseSchema: Schema<ListDataflowEndpointGroupsResponse> =
  s.object<ListDataflowEndpointGroupsResponse>(
    {
      nextToken: s.optional(s.string()),
      dataflowEndpointGroupList: s.optional(s.array(s.lazy(() => dataflowEndpointListItemSchema))),
    },
    { additionalProperties: s.json() },
  );

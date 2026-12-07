import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groundStationReservationListItemSchema,
  type GroundStationReservationListItem,
} from "./ground-station-reservation-list-item.js";

export type ListGroundStationReservationsResponse = {
  /** List of ground station reservations. */
  reservationList: GroundStationReservationListItem[];
  /**
   * Next token to be used in a subsequent ListGroundStationReservations call to retrieve the next
   * page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroundStationReservationsResponseSchema: Schema<ListGroundStationReservationsResponse> =
  s.object<ListGroundStationReservationsResponse>(
    {
      reservationList: s.array(s.lazy(() => groundStationReservationListItemSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

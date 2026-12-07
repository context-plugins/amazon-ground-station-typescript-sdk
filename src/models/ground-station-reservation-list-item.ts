import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationDetailsSchema, type ReservationDetails } from "./reservation-details.js";
import { reservationTypeSchema, type ReservationType } from "./reservation-type.js";

export type GroundStationReservationListItem = {
  /** Type of a ground station reservation. */
  reservationType: ReservationType;
  /** ID of a ground station. */
  groundStationId: string;
  /** Name of an antenna. */
  antennaName: string;
  /** Start time of a ground station reservation in UTC. */
  startTime: string;
  /** End time of a ground station reservation in UTC. */
  endTime: string;
  /** Exactly one member is set. */
  reservationDetails: ReservationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groundStationReservationListItemSchema: Schema<GroundStationReservationListItem> =
  s.object<GroundStationReservationListItem>(
    {
      reservationType: reservationTypeSchema,
      groundStationId: s.string(),
      antennaName: s.string(),
      startTime: s.string(),
      endTime: s.string(),
      reservationDetails: reservationDetailsSchema,
    },
    { additionalProperties: s.json() },
  );

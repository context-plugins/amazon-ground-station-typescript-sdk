import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReservationTypeListGroundStationReservations = {
  Maintenance: "MAINTENANCE",
  Contact: "CONTACT",
} as const;
export type ReservationTypeListGroundStationReservations =
  | (typeof ReservationTypeListGroundStationReservations)[keyof typeof ReservationTypeListGroundStationReservations]
  | (string & {});

export const reservationTypeListGroundStationReservationsSchema: EnumSchema<ReservationTypeListGroundStationReservations> =
  s.enumOf<ReservationTypeListGroundStationReservations>(ReservationTypeListGroundStationReservations);

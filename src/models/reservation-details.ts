import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactReservationDetailsSchema,
  type ContactReservationDetails,
} from "./contact-reservation-details.js";
import {
  maintenanceReservationDetailsSchema,
  type MaintenanceReservationDetails,
} from "./maintenance-reservation-details.js";

/** Exactly one member is set. */
export type ReservationDetails = {
  maintenance?: MaintenanceReservationDetails;
  contact?: ContactReservationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationDetailsSchema: Schema<ReservationDetails> = s.object<ReservationDetails>(
  {
    maintenance: s.optional(s.lazy(() => maintenanceReservationDetailsSchema)),
    contact: s.optional(s.lazy(() => contactReservationDetailsSchema)),
  },
  { additionalProperties: s.json() },
);

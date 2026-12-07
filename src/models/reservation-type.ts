import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of a ground station reservation. */
export const ReservationType = {
  Maintenance: "MAINTENANCE",
  Contact: "CONTACT",
} as const;
export type ReservationType = (typeof ReservationType)[keyof typeof ReservationType] | (string & {});

export const reservationTypeSchema: EnumSchema<ReservationType> = s.enumOf<ReservationType>(ReservationType);

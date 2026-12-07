import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactReservationDetails = {
  /** UUID of a contact. */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactReservationDetailsSchema: Schema<ContactReservationDetails> =
  s.object<ContactReservationDetails>(
    {
      contactId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

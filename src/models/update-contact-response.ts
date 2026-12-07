import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateContactResponse = {
  /** UUID of a contact. */
  contactId?: string;
  /** Version ID of a contact. */
  versionId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContactResponseSchema: Schema<UpdateContactResponse> = s.object<UpdateContactResponse>(
  {
    contactId: s.optional(s.string()),
    versionId: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

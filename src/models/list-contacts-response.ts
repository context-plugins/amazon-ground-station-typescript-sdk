import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactDataSchema, type ContactData } from "./contact-data.js";

export type ListContactsResponse = {
  /**
   * Next token returned in the response of a previous ListContacts call. Used to get the next page
   * of results.
   */
  nextToken?: string;
  /** List of contacts. */
  contactList?: ContactData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactsResponseSchema: Schema<ListContactsResponse> = s.object<ListContactsResponse>(
  {
    nextToken: s.optional(s.string()),
    contactList: s.optional(s.array(s.lazy(() => contactDataSchema))),
  },
  { additionalProperties: s.json() },
);

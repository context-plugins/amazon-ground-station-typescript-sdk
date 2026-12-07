import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactVersionSchema, type ContactVersion } from "./contact-version.js";

export type ListContactVersionsResponse = {
  /**
   * Next token to be used in a subsequent ListContactVersions call to retrieve the next page of
   * results.
   */
  nextToken?: string;
  /** List of contact versions. */
  contactVersionsList?: ContactVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactVersionsResponseSchema: Schema<ListContactVersionsResponse> =
  s.object<ListContactVersionsResponse>(
    {
      nextToken: s.optional(s.string()),
      contactVersionsList: s.optional(s.array(s.lazy(() => contactVersionSchema))),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ephemerisItemSchema, type EphemerisItem } from "./ephemeris-item.js";

export type ListEphemeridesResponse = {
  /** Pagination token. */
  nextToken?: string;
  /** List of ephemerides. */
  ephemerides?: EphemerisItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEphemeridesResponseSchema: Schema<ListEphemeridesResponse> =
  s.object<ListEphemeridesResponse>(
    {
      nextToken: s.optional(s.string()),
      ephemerides: s.optional(s.array(s.lazy(() => ephemerisItemSchema))),
    },
    { additionalProperties: s.json() },
  );

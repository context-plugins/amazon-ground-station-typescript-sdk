import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ephemerisFilterSchema, type EphemerisFilter } from "./ephemeris-filter.js";
import { statusListSchema, type StatusList } from "./status-list.js";

export type ContactsRequest = {
  /** Maximum number of contacts returned. */
  maxResults?: number;
  /**
   * Next token returned in the request of a previous ListContacts call. Used to get the next page
   * of results.
   */
  nextToken?: string;
  /** Status of a contact reservation. */
  statusList: StatusList[];
  /** Start time of a contact in UTC. */
  startTime: string;
  /** End time of a contact in UTC. */
  endTime: string;
  /** Name of a ground station. */
  groundStation?: string;
  /** ARN of a satellite. */
  satelliteArn?: string;
  /** ARN of a mission profile. */
  missionProfileArn?: string;
  /** Exactly one member is set. */
  ephemeris?: EphemerisFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsRequestSchema: Schema<ContactsRequest> = s.object<ContactsRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    statusList: s.array(s.lazy(() => statusListSchema)),
    startTime: s.string(),
    endTime: s.string(),
    groundStation: s.optional(s.string()),
    satelliteArn: s.optional(s.string()),
    missionProfileArn: s.optional(s.string()),
    ephemeris: s.optional(s.lazy(() => ephemerisFilterSchema)),
  },
  { additionalProperties: s.json() },
);

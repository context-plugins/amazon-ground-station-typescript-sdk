import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactStatusSchema, type ContactStatus } from "./contact-status.js";
import { contactVersionSchema, type ContactVersion } from "./contact-version.js";
import { elevationSchema, type Elevation } from "./elevation.js";
import { ephemerisResponseDataSchema, type EphemerisResponseData } from "./ephemeris-response-data.js";

export type ContactData = {
  /** UUID of a contact. */
  contactId?: string;
  /** ARN of a mission profile. */
  missionProfileArn?: string;
  /** ARN of a satellite. */
  satelliteArn?: string;
  /** Start time of a contact in UTC. */
  startTime?: string;
  /** End time of a contact in UTC. */
  endTime?: string;
  /**
   * Start time in UTC of the pre-pass period, at which you receive a CloudWatch event indicating an
   * upcoming pass.
   */
  prePassStartTime?: string;
  /**
   * End time in UTC of the post-pass period, at which you receive a CloudWatch event indicating the
   * pass has finished.
   */
  postPassEndTime?: string;
  /** Name of a ground station. */
  groundStation?: string;
  /** Status of a contact. */
  contactStatus?: ContactStatus;
  /** Error message of a contact. */
  errorMessage?: string;
  maximumElevation?: Elevation;
  /** Region of a contact. */
  region?: string;
  /** Tags assigned to a contact. */
  tags?: Record<string, string>;
  /**
   * Projected time in UTC your satellite will rise above the receive mask. This time is based on
   * the satellite's current active ephemeris for future contacts and the ephemeris that was active
   * during contact execution for completed contacts. This field is not present for contacts with a
   * SCHEDULING or SCHEDULED status.
   */
  visibilityStartTime?: string;
  /**
   * Projected time in UTC your satellite will set below the receive mask. This time is based on the
   * satellite's current active ephemeris for future contacts and the ephemeris that was active
   * during contact execution for completed contacts. This field is not present for contacts with a
   * SCHEDULING or SCHEDULED status.
   */
  visibilityEndTime?: string;
  ephemeris?: EphemerisResponseData;
  version?: ContactVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDataSchema: Schema<ContactData> = s.object<ContactData>(
  {
    contactId: s.optional(s.string()),
    missionProfileArn: s.optional(s.string()),
    satelliteArn: s.optional(s.string()),
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
    prePassStartTime: s.optional(s.string()),
    postPassEndTime: s.optional(s.string()),
    groundStation: s.optional(s.string()),
    contactStatus: s.optional(s.lazy(() => contactStatusSchema)),
    errorMessage: s.optional(s.string()),
    maximumElevation: s.optional(s.lazy(() => elevationSchema)),
    region: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    visibilityStartTime: s.optional(s.string()),
    visibilityEndTime: s.optional(s.string()),
    ephemeris: s.optional(s.lazy(() => ephemerisResponseDataSchema)),
    version: s.optional(s.lazy(() => contactVersionSchema)),
  },
  { additionalProperties: s.json() },
);

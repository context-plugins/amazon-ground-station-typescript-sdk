import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCodeSchema, type FailureCode } from "./failure-code.js";
import { statusContactVersionSchema, type StatusContactVersion } from "./status-contact-version.js";

export type ContactVersion = {
  /** Version ID of a contact. */
  versionId?: number;
  /** Time the contact version was created in UTC. */
  created?: string;
  /**
   * Time the contact version was activated in UTC. A version is activated when it becomes the
   * current active version of the contact.
   */
  activated?: string;
  /**
   * Time the contact version was superseded in UTC. A version is superseded when a newer version
   * becomes active.
   */
  superseded?: string;
  /** Time the contact version was last updated in UTC. */
  lastUpdated?: string;
  /** Status of the contact version. */
  status?: StatusContactVersion;
  /** List of failure codes for the contact version. */
  failureCodes?: FailureCode[];
  /** Failure message for the contact version. */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactVersionSchema: Schema<ContactVersion> = s.object<ContactVersion>(
  {
    versionId: s.optional(s.int()),
    created: s.optional(s.string()),
    activated: s.optional(s.string()),
    superseded: s.optional(s.string()),
    lastUpdated: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusContactVersionSchema)),
    failureCodes: s.optional(s.array(s.lazy(() => failureCodeSchema))),
    failureMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the contact version. */
export const StatusContactVersion = {
  Updating: "UPDATING",
  Active: "ACTIVE",
  Superseded: "SUPERSEDED",
  FailedToUpdate: "FAILED_TO_UPDATE",
} as const;
export type StatusContactVersion =
  | (typeof StatusContactVersion)[keyof typeof StatusContactVersion]
  | (string & {});

export const statusContactVersionSchema: EnumSchema<StatusContactVersion> =
  s.enumOf<StatusContactVersion>(StatusContactVersion);

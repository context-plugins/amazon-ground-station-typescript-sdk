import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of a dataflow endpoint. */
export const StatusAwsGroundStationContactApi = {
  Created: "created",
  Creating: "creating",
  Deleted: "deleted",
  Deleting: "deleting",
  Failed: "failed",
} as const;
export type StatusAwsGroundStationContactApi =
  | (typeof StatusAwsGroundStationContactApi)[keyof typeof StatusAwsGroundStationContactApi]
  | (string & {});

export const statusAwsGroundStationContactApiSchema: EnumSchema<StatusAwsGroundStationContactApi> =
  s.enumOf<StatusAwsGroundStationContactApi>(StatusAwsGroundStationContactApi);

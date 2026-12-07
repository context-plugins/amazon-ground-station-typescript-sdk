import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type AggregateStatus = {
  /** Aggregate status. */
  status: Status;
  /** Sparse map of failure signatures. */
  signatureMap?: Record<string, boolean>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateStatusSchema: Schema<AggregateStatus> = s.object<AggregateStatus>(
  {
    status: statusSchema,
    signatureMap: s.optional(s.record(s.string(), s.boolean())),
  },
  { additionalProperties: s.json() },
);

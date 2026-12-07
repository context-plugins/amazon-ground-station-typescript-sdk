import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { sourceSchema, type Source } from "./source.js";

export type DataflowDetail = {
  source?: Source;
  destination?: Destination;
  /** Error message for a dataflow. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataflowDetailSchema: Schema<DataflowDetail> = s.object<DataflowDetail>(
  {
    source: s.optional(s.lazy(() => sourceSchema)),
    destination: s.optional(s.lazy(() => destinationSchema)),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

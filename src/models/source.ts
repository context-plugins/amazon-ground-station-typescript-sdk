import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configDetailsSchema, type ConfigDetails } from "./config-details.js";
import { configTypeSchema, type ConfigType } from "./config-type.js";

export type Source = {
  /** Type of a Config. */
  configType?: ConfigType;
  /** UUID of a Config. */
  configId?: string;
  /** Exactly one member is set. */
  configDetails?: ConfigDetails;
  /** Region of a dataflow source. */
  dataflowSourceRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSchema: Schema<Source> = s.object<Source>(
  {
    configType: s.optional(s.lazy(() => configTypeSchema)),
    configId: s.optional(s.string()),
    configDetails: s.optional(s.lazy(() => configDetailsSchema)),
    dataflowSourceRegion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

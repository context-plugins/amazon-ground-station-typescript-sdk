import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configTypeDataSchema, type ConfigTypeData } from "./config-type-data.js";

export type ConfigRequest = {
  /** Name of a Config. */
  name: string;
  /** Exactly one member is set. */
  configData: ConfigTypeData;
  /** Tags assigned to a Config. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configRequestSchema: Schema<ConfigRequest> = s.object<ConfigRequest>(
  {
    name: s.string(),
    configData: configTypeDataSchema,
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);

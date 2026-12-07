import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configTypeDataSchema, type ConfigTypeData } from "./config-type-data.js";

export type ConfigRequestUpdateConfig = {
  /** Name of a Config. */
  name: string;
  /** Exactly one member is set. */
  configData: ConfigTypeData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configRequestUpdateConfigSchema: Schema<ConfigRequestUpdateConfig> =
  s.object<ConfigRequestUpdateConfig>(
    {
      name: s.string(),
      configData: configTypeDataSchema,
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configTypeDataSchema, type ConfigTypeData } from "./config-type-data.js";
import { configTypeSchema, type ConfigType } from "./config-type.js";

export type GetConfigResponse = {
  /** UUID of a Config. */
  configId: string;
  /** ARN of a Config */
  configArn: string;
  /** Name of a Config. */
  name: string;
  /** Type of a Config. */
  configType?: ConfigType;
  /** Exactly one member is set. */
  configData: ConfigTypeData;
  /** Tags assigned to a Config. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConfigResponseSchema: Schema<GetConfigResponse> = s.object<GetConfigResponse>(
  {
    configId: s.string(),
    configArn: s.string(),
    name: s.string(),
    configType: s.optional(s.lazy(() => configTypeSchema)),
    configData: configTypeDataSchema,
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);

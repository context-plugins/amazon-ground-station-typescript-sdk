import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configTypeSchema, type ConfigType } from "./config-type.js";

export type ConfigIdResponse = {
  /** UUID of a Config. */
  configId?: string;
  /** Type of a Config. */
  configType?: ConfigType;
  /** ARN of a Config. */
  configArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configIdResponseSchema: Schema<ConfigIdResponse> = s.object<ConfigIdResponse>(
  {
    configId: s.optional(s.string()),
    configType: s.optional(s.lazy(() => configTypeSchema)),
    configArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

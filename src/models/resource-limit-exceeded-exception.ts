import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceLimitExceededException = {
  message?: string;
  /** Name of the parameter that exceeded the resource limit. */
  parameterName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceLimitExceededExceptionSchema: Schema<ResourceLimitExceededException> =
  s.object<ResourceLimitExceededException>(
    {
      message: s.optional(s.string()),
      parameterName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

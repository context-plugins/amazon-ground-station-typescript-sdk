import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DependencyExceptionError = {
  message?: string;
  /** Name of the parameter that caused the exception. */
  parameterName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependencyExceptionErrorSchema: Schema<DependencyExceptionError> =
  s.object<DependencyExceptionError>(
    {
      message: s.optional(s.string()),
      parameterName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type EphemerisErrorReason = {
  /**
   * The error code identifying the type of validation failure. See the Troubleshooting Invalid
   * Ephemerides guide for error code details.
   */
  errorCode: ErrorCode;
  /**
   * A human-readable message describing the validation failure. Provides specific details about
   * what failed and may include suggestions for remediation.
   */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisErrorReasonSchema: Schema<EphemerisErrorReason> = s.object<EphemerisErrorReason>(
  {
    errorCode: errorCodeSchema,
    errorMessage: s.string(),
  },
  { additionalProperties: s.json() },
);

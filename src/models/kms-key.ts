import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type KmsKey = {
  /** KMS Key Arn. */
  kmsKeyArn?: string;
  /** KMS Alias Arn. */
  kmsAliasArn?: string;
  /** KMS Alias Name. */
  kmsAliasName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsKeySchema: Schema<KmsKey> = s.object<KmsKey>(
  {
    kmsKeyArn: s.optional(s.string()),
    kmsAliasArn: s.optional(s.string()),
    kmsAliasName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

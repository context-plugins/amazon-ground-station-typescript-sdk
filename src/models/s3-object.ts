import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Object = {
  /** An Amazon S3 Bucket name. */
  bucket?: string;
  /** An Amazon S3 key for the ephemeris. */
  key?: string;
  /** For versioned Amazon S3 objects, the version to use for the ephemeris. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectSchema: Schema<S3Object> = s.object<S3Object>(
  {
    bucket: s.optional(s.string()),
    key: s.optional(s.string()),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

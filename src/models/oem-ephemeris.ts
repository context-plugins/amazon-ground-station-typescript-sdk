import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

export type OemEphemeris = {
  s3Object?: S3Object;
  /** OEM data that you provide directly instead of using an Amazon S3 object. */
  oemData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oemEphemerisSchema: Schema<OemEphemeris> = s.object<OemEphemeris>(
  {
    s3Object: s.optional(s.lazy(() => s3ObjectSchema)),
    oemData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

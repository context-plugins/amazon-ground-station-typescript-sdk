import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

export type EphemerisDescription = {
  sourceS3Object?: S3Object;
  /** Supplied ephemeris data. */
  ephemerisData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemerisDescriptionSchema: Schema<EphemerisDescription> = s.object<EphemerisDescription>(
  {
    sourceS3Object: s.optional(s.lazy(() => s3ObjectSchema)),
    ephemerisData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";
import { tleDataSchema, type TleData } from "./tle-data.js";

export type TleEphemeris = {
  s3Object?: S3Object;
  /** TLE data that you provide directly instead of using an Amazon S3 object. */
  tleData?: TleData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tleEphemerisSchema: Schema<TleEphemeris> = s.object<TleEphemeris>(
  {
    s3Object: s.optional(s.lazy(() => s3ObjectSchema)),
    tleData: s.optional(s.array(s.lazy(() => tleDataSchema))),
  },
  { additionalProperties: s.json() },
);

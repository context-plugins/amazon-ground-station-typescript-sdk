import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  antennaDemodDecodeDetailsSchema,
  type AntennaDemodDecodeDetails,
} from "./antenna-demod-decode-details.js";
import { endpointDetailsSchema, type EndpointDetails } from "./endpoint-details.js";
import { s3RecordingDetailsSchema, type S3RecordingDetails } from "./s3-recording-details.js";

/** Exactly one member is set. */
export type ConfigDetails = {
  endpointDetails?: EndpointDetails;
  antennaDemodDecodeDetails?: AntennaDemodDecodeDetails;
  s3RecordingDetails?: S3RecordingDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configDetailsSchema: Schema<ConfigDetails> = s.object<ConfigDetails>(
  {
    endpointDetails: s.optional(s.lazy(() => endpointDetailsSchema)),
    antennaDemodDecodeDetails: s.optional(s.lazy(() => antennaDemodDecodeDetailsSchema)),
    s3RecordingDetails: s.optional(s.lazy(() => s3RecordingDetailsSchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsKeySchema, type KmsKey } from "./kms-key.js";

export type GetMissionProfileResponse = {
  /** UUID of a mission profile. */
  missionProfileId?: string;
  /** ARN of a mission profile. */
  missionProfileArn?: string;
  /** Name of a mission profile. */
  name?: string;
  /** Region of a mission profile. */
  region?: string;
  /**
   * Amount of time prior to contact start you'd like to receive a CloudWatch event indicating an
   * upcoming pass.
   */
  contactPrePassDurationSeconds?: number;
  /**
   * Amount of time after a contact ends that you'd like to receive a CloudWatch event indicating
   * the pass has finished.
   */
  contactPostPassDurationSeconds?: number;
  /**
   * Smallest amount of time in seconds that you'd like to see for an available contact. AWS Ground
   * Station will not present you with contacts shorter than this duration.
   */
  minimumViableContactDurationSeconds?: number;
  /** A list of lists of ARNs. Each list of ARNs is an edge, with a from Config and a to Config. */
  dataflowEdges?: string[][];
  /** ARN of a tracking Config. */
  trackingConfigArn?: string;
  /** ARN of a telemetry sink Config. */
  telemetrySinkConfigArn?: string;
  /** Tags assigned to a mission profile. */
  tags?: Record<string, string>;
  /** Exactly one member is set. */
  streamsKmsKey?: KmsKey;
  /** Role to use for encrypting streams with KMS key. */
  streamsKmsRole?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMissionProfileResponseSchema: Schema<GetMissionProfileResponse> =
  s.object<GetMissionProfileResponse>(
    {
      missionProfileId: s.optional(s.string()),
      missionProfileArn: s.optional(s.string()),
      name: s.optional(s.string()),
      region: s.optional(s.string()),
      contactPrePassDurationSeconds: s.optional(s.int()),
      contactPostPassDurationSeconds: s.optional(s.int()),
      minimumViableContactDurationSeconds: s.optional(s.int()),
      dataflowEdges: s.optional(s.array(s.array(s.string()))),
      trackingConfigArn: s.optional(s.string()),
      telemetrySinkConfigArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      streamsKmsKey: s.optional(s.lazy(() => kmsKeySchema)),
      streamsKmsRole: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

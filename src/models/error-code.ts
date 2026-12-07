import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The error code identifying the type of validation failure. See the Troubleshooting Invalid
 * Ephemerides guide for error code details.
 */
export const ErrorCode = {
  InternalError: "INTERNAL_ERROR",
  MismatchedSatcatId: "MISMATCHED_SATCAT_ID",
  OemVersionUnsupported: "OEM_VERSION_UNSUPPORTED",
  OriginatorMissing: "ORIGINATOR_MISSING",
  CreationDateMissing: "CREATION_DATE_MISSING",
  ObjectNameMissing: "OBJECT_NAME_MISSING",
  ObjectIdMissing: "OBJECT_ID_MISSING",
  RefFrameUnsupported: "REF_FRAME_UNSUPPORTED",
  RefFrameEpochUnsupported: "REF_FRAME_EPOCH_UNSUPPORTED",
  TimeSystemUnsupported: "TIME_SYSTEM_UNSUPPORTED",
  CenterBodyUnsupported: "CENTER_BODY_UNSUPPORTED",
  InterpolationMissing: "INTERPOLATION_MISSING",
  InterpolationDegreeInvalid: "INTERPOLATION_DEGREE_INVALID",
  AzElSegmentListMissing: "AZ_EL_SEGMENT_LIST_MISSING",
  InsufficientTimeAzEl: "INSUFFICIENT_TIME_AZ_EL",
  StartTimeInFuture: "START_TIME_IN_FUTURE",
  EndTimeInPast: "END_TIME_IN_PAST",
  ExpirationTimeTooEarly: "EXPIRATION_TIME_TOO_EARLY",
  StartTimeMetadataTooEarly: "START_TIME_METADATA_TOO_EARLY",
  StopTimeMetadataTooLate: "STOP_TIME_METADATA_TOO_LATE",
  AzElSegmentEndTimeBeforeStartTime: "AZ_EL_SEGMENT_END_TIME_BEFORE_START_TIME",
  AzElSegmentTimesOverlap: "AZ_EL_SEGMENT_TIMES_OVERLAP",
  AzElSegmentsOutOfOrder: "AZ_EL_SEGMENTS_OUT_OF_ORDER",
  TimeAzElItemsOutOfOrder: "TIME_AZ_EL_ITEMS_OUT_OF_ORDER",
  MeanMotionInvalid: "MEAN_MOTION_INVALID",
  TimeAzElAzRadianRangeInvalid: "TIME_AZ_EL_AZ_RADIAN_RANGE_INVALID",
  TimeAzElElRadianRangeInvalid: "TIME_AZ_EL_EL_RADIAN_RANGE_INVALID",
  TimeAzElAzDegreeRangeInvalid: "TIME_AZ_EL_AZ_DEGREE_RANGE_INVALID",
  TimeAzElElDegreeRangeInvalid: "TIME_AZ_EL_EL_DEGREE_RANGE_INVALID",
  TimeAzElAngleUnitsInvalid: "TIME_AZ_EL_ANGLE_UNITS_INVALID",
  InsufficientKmsPermissions: "INSUFFICIENT_KMS_PERMISSIONS",
  FileFormatInvalid: "FILE_FORMAT_INVALID",
  AzElSegmentReferenceEpochInvalid: "AZ_EL_SEGMENT_REFERENCE_EPOCH_INVALID",
  AzElSegmentStartTimeInvalid: "AZ_EL_SEGMENT_START_TIME_INVALID",
  AzElSegmentEndTimeInvalid: "AZ_EL_SEGMENT_END_TIME_INVALID",
  AzElSegmentValidTimeRangeInvalid: "AZ_EL_SEGMENT_VALID_TIME_RANGE_INVALID",
  AzElSegmentEndTimeTooLate: "AZ_EL_SEGMENT_END_TIME_TOO_LATE",
  AzElTotalDurationExceeded: "AZ_EL_TOTAL_DURATION_EXCEEDED",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);

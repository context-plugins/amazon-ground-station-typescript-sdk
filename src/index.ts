export { AmazonGroundStationClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Agent } from "./resources/agent.js";
export { Config } from "./resources/config.js";
export { Contact } from "./resources/contact.js";
export { Contacts } from "./resources/contacts.js";
export { DataflowEndpointGroup } from "./resources/dataflow-endpoint-group.js";
export { Ephemerides } from "./resources/ephemerides.js";
export { Ephemeris } from "./resources/ephemeris.js";
export { Groundstation } from "./resources/groundstation.js";
export { MinuteUsage } from "./resources/minute-usage.js";
export { Missionprofile } from "./resources/missionprofile.js";
export { Operations } from "./resources/operations.js";
export { Satellite } from "./resources/satellite.js";
export { Tags } from "./resources/tags.js";
export { Versions } from "./resources/versions.js";

export { agentRequestSchema, type AgentRequest } from "./models/agent-request.js";
export {
  agentRequestUpdateAgentStatusSchema,
  type AgentRequestUpdateAgentStatus,
} from "./models/agent-request-update-agent-status.js";
export { agentDetailsSchema, type AgentDetails } from "./models/agent-details.js";
export { AgentStatus, agentStatusSchema } from "./models/agent-status.js";
export {
  AgentStatusDownlinkAwsGroundStationAgentEndpointDetails,
  agentStatusDownlinkAwsGroundStationAgentEndpointDetailsSchema,
} from "./models/agent-status-downlink-aws-ground-station-agent-endpoint-details.js";
export {
  AgentStatusUplinkAwsGroundStationAgentEndpointDetails,
  agentStatusUplinkAwsGroundStationAgentEndpointDetailsSchema,
} from "./models/agent-status-uplink-aws-ground-station-agent-endpoint-details.js";
export { aggregateStatusSchema, type AggregateStatus } from "./models/aggregate-status.js";
export { AngleUnit, angleUnitSchema } from "./models/angle-unit.js";
export {
  antennaDemodDecodeDetailsSchema,
  type AntennaDemodDecodeDetails,
} from "./models/antenna-demod-decode-details.js";
export { antennaDownlinkConfigSchema, type AntennaDownlinkConfig } from "./models/antenna-downlink-config.js";
export {
  antennaDownlinkDemodDecodeConfigSchema,
  type AntennaDownlinkDemodDecodeConfig,
} from "./models/antenna-downlink-demod-decode-config.js";
export { antennaListItemSchema, type AntennaListItem } from "./models/antenna-list-item.js";
export { antennaUplinkConfigSchema, type AntennaUplinkConfig } from "./models/antenna-uplink-config.js";
export { AuditResults, auditResultsSchema } from "./models/audit-results.js";
export {
  AuditResultsDownlinkAwsGroundStationAgentEndpointDetails,
  auditResultsDownlinkAwsGroundStationAgentEndpointDetailsSchema,
} from "./models/audit-results-downlink-aws-ground-station-agent-endpoint-details.js";
export {
  AuditResultsUplinkAwsGroundStationAgentEndpointDetails,
  auditResultsUplinkAwsGroundStationAgentEndpointDetailsSchema,
} from "./models/audit-results-uplink-aws-ground-station-agent-endpoint-details.js";
export { Autotrack, autotrackSchema } from "./models/autotrack.js";
export {
  awsGroundStationAgentEndpointSchema,
  type AwsGroundStationAgentEndpoint,
} from "./models/aws-ground-station-agent-endpoint.js";
export { azElEphemerisSchema, type AzElEphemeris } from "./models/az-el-ephemeris.js";
export { azElEphemerisFilterSchema, type AzElEphemerisFilter } from "./models/az-el-ephemeris-filter.js";
export {
  azElProgramTrackSettingsSchema,
  type AzElProgramTrackSettings,
} from "./models/az-el-program-track-settings.js";
export { azElSegmentSchema, type AzElSegment } from "./models/az-el-segment.js";
export { azElSegmentsSchema, type AzElSegments } from "./models/az-el-segments.js";
export { azElSegmentsDataSchema, type AzElSegmentsData } from "./models/az-el-segments-data.js";
export { componentStatusDataSchema, type ComponentStatusData } from "./models/component-status-data.js";
export { componentVersionSchema, type ComponentVersion } from "./models/component-version.js";
export { configRequestSchema, type ConfigRequest } from "./models/config-request.js";
export {
  configRequestUpdateConfigSchema,
  type ConfigRequestUpdateConfig,
} from "./models/config-request-update-config.js";
export { configDetailsSchema, type ConfigDetails } from "./models/config-details.js";
export { configIdResponseSchema, type ConfigIdResponse } from "./models/config-id-response.js";
export { configListItemSchema, type ConfigListItem } from "./models/config-list-item.js";
export { ConfigType, configTypeSchema } from "./models/config-type.js";
export { configTypeDataSchema, type ConfigTypeData } from "./models/config-type-data.js";
export { connectionDetailsSchema, type ConnectionDetails } from "./models/connection-details.js";
export { contactRequestSchema, type ContactRequest } from "./models/contact-request.js";
export {
  contactVersionsRequestSchema,
  type ContactVersionsRequest,
} from "./models/contact-versions-request.js";
export { contactDataSchema, type ContactData } from "./models/contact-data.js";
export { contactIdResponseSchema, type ContactIdResponse } from "./models/contact-id-response.js";
export {
  contactReservationDetailsSchema,
  type ContactReservationDetails,
} from "./models/contact-reservation-details.js";
export { ContactStatus, contactStatusSchema } from "./models/contact-status.js";
export { contactVersionSchema, type ContactVersion } from "./models/contact-version.js";
export { contactsRequestSchema, type ContactsRequest } from "./models/contacts-request.js";
export {
  createDataflowEndpointGroupV2ResponseSchema,
  type CreateDataflowEndpointGroupV2Response,
} from "./models/create-dataflow-endpoint-group-v2-response.js";
export { createEndpointDetailsSchema, type CreateEndpointDetails } from "./models/create-endpoint-details.js";
export { dataflowDetailSchema, type DataflowDetail } from "./models/dataflow-detail.js";
export { dataflowEndpointSchema, type DataflowEndpoint } from "./models/dataflow-endpoint.js";
export {
  dataflowEndpointConfigSchema,
  type DataflowEndpointConfig,
} from "./models/dataflow-endpoint-config.js";
export {
  dataflowEndpointGroupRequestSchema,
  type DataflowEndpointGroupRequest,
} from "./models/dataflow-endpoint-group-request.js";
export {
  dataflowEndpointGroupIdResponseSchema,
  type DataflowEndpointGroupIdResponse,
} from "./models/dataflow-endpoint-group-id-response.js";
export {
  dataflowEndpointGroupV2RequestSchema,
  type DataflowEndpointGroupV2Request,
} from "./models/dataflow-endpoint-group-v2-request.js";
export {
  dataflowEndpointListItemSchema,
  type DataflowEndpointListItem,
} from "./models/dataflow-endpoint-list-item.js";
export { decodeConfigSchema, type DecodeConfig } from "./models/decode-config.js";
export { demodulationConfigSchema, type DemodulationConfig } from "./models/demodulation-config.js";
export { dependencyExceptionSchema, type DependencyException } from "./models/dependency-exception.js";
export {
  dependencyExceptionErrorSchema,
  type DependencyExceptionError,
} from "./models/dependency-exception-error.js";
export {
  describeContactResponseSchema,
  type DescribeContactResponse,
} from "./models/describe-contact-response.js";
export {
  describeContactVersionResponseSchema,
  type DescribeContactVersionResponse,
} from "./models/describe-contact-version-response.js";
export {
  describeEphemerisResponseSchema,
  type DescribeEphemerisResponse,
} from "./models/describe-ephemeris-response.js";
export { destinationSchema, type Destination } from "./models/destination.js";
export { discoveryDataSchema, type DiscoveryData } from "./models/discovery-data.js";
export {
  downlinkAwsGroundStationAgentEndpointSchema,
  type DownlinkAwsGroundStationAgentEndpoint,
} from "./models/downlink-aws-ground-station-agent-endpoint.js";
export {
  downlinkAwsGroundStationAgentEndpointDetailsSchema,
  type DownlinkAwsGroundStationAgentEndpointDetails,
} from "./models/downlink-aws-ground-station-agent-endpoint-details.js";
export {
  downlinkConnectionDetailsSchema,
  type DownlinkConnectionDetails,
} from "./models/downlink-connection-details.js";
export {
  downlinkDataflowDetailsSchema,
  type DownlinkDataflowDetails,
} from "./models/downlink-dataflow-details.js";
export { eirpSchema, type Eirp } from "./models/eirp.js";
export { elevationSchema, type Elevation } from "./models/elevation.js";
export { endpointDetailsSchema, type EndpointDetails } from "./models/endpoint-details.js";
export { ephemeridesRequestSchema, type EphemeridesRequest } from "./models/ephemerides-request.js";
export { ephemerisRequestSchema, type EphemerisRequest } from "./models/ephemeris-request.js";
export {
  ephemerisRequestUpdateEphemerisSchema,
  type EphemerisRequestUpdateEphemeris,
} from "./models/ephemeris-request-update-ephemeris.js";
export { ephemerisDataSchema, type EphemerisData } from "./models/ephemeris-data.js";
export { ephemerisDescriptionSchema, type EphemerisDescription } from "./models/ephemeris-description.js";
export { ephemerisErrorReasonSchema, type EphemerisErrorReason } from "./models/ephemeris-error-reason.js";
export { ephemerisFilterSchema, type EphemerisFilter } from "./models/ephemeris-filter.js";
export { ephemerisIdResponseSchema, type EphemerisIdResponse } from "./models/ephemeris-id-response.js";
export { ephemerisItemSchema, type EphemerisItem } from "./models/ephemeris-item.js";
export { ephemerisMetaDataSchema, type EphemerisMetaData } from "./models/ephemeris-meta-data.js";
export { ephemerisResponseDataSchema, type EphemerisResponseData } from "./models/ephemeris-response-data.js";
export { EphemerisType, ephemerisTypeSchema } from "./models/ephemeris-type.js";
export {
  ephemerisTypeDescriptionSchema,
  type EphemerisTypeDescription,
} from "./models/ephemeris-type-description.js";
export {
  EphemerisTypeAwsGroundStationEphemeridesApi,
  ephemerisTypeAwsGroundStationEphemeridesApiSchema,
} from "./models/ephemeris-type-aws-ground-station-ephemerides-api.js";
export {
  EphemerisTypeEphemeridesRequest,
  ephemerisTypeEphemeridesRequestSchema,
} from "./models/ephemeris-type-ephemerides-request.js";
export { ErrorCode, errorCodeSchema } from "./models/error-code.js";
export { FailureCode, failureCodeSchema } from "./models/failure-code.js";
export { frequencySchema, type Frequency } from "./models/frequency.js";
export { frequencyBandwidthSchema, type FrequencyBandwidth } from "./models/frequency-bandwidth.js";
export {
  getAgentConfigurationResponseSchema,
  type GetAgentConfigurationResponse,
} from "./models/get-agent-configuration-response.js";
export {
  getAgentTaskResponseUrlResponseSchema,
  type GetAgentTaskResponseUrlResponse,
} from "./models/get-agent-task-response-url-response.js";
export { getConfigResponseSchema, type GetConfigResponse } from "./models/get-config-response.js";
export {
  getDataflowEndpointGroupResponseSchema,
  type GetDataflowEndpointGroupResponse,
} from "./models/get-dataflow-endpoint-group-response.js";
export {
  getMinuteUsageResponseSchema,
  type GetMinuteUsageResponse,
} from "./models/get-minute-usage-response.js";
export {
  getMissionProfileResponseSchema,
  type GetMissionProfileResponse,
} from "./models/get-mission-profile-response.js";
export { getSatelliteResponseSchema, type GetSatelliteResponse } from "./models/get-satellite-response.js";
export { groundStationDataSchema, type GroundStationData } from "./models/ground-station-data.js";
export {
  groundStationReservationListItemSchema,
  type GroundStationReservationListItem,
} from "./models/ground-station-reservation-list-item.js";
export { HealthReason, healthReasonSchema } from "./models/health-reason.js";
export { HealthStatus, healthStatusSchema } from "./models/health-status.js";
export { iso8601TimeRangeSchema, type Iso8601TimeRange } from "./models/iso8601-time-range.js";
export { integerRangeSchema, type IntegerRange } from "./models/integer-range.js";
export {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "./models/invalid-parameter-exception.js";
export {
  invalidParameterExceptionErrorSchema,
  type InvalidParameterExceptionError,
} from "./models/invalid-parameter-exception-error.js";
export { InvalidReason, invalidReasonSchema } from "./models/invalid-reason.js";
export {
  kinesisDataStreamDataSchema,
  type KinesisDataStreamData,
} from "./models/kinesis-data-stream-data.js";
export { kmsKeySchema, type KmsKey } from "./models/kms-key.js";
export { listAntennasResponseSchema, type ListAntennasResponse } from "./models/list-antennas-response.js";
export { listConfigsResponseSchema, type ListConfigsResponse } from "./models/list-configs-response.js";
export {
  listContactVersionsResponseSchema,
  type ListContactVersionsResponse,
} from "./models/list-contact-versions-response.js";
export { listContactsResponseSchema, type ListContactsResponse } from "./models/list-contacts-response.js";
export {
  listDataflowEndpointGroupsResponseSchema,
  type ListDataflowEndpointGroupsResponse,
} from "./models/list-dataflow-endpoint-groups-response.js";
export {
  listEphemeridesResponseSchema,
  type ListEphemeridesResponse,
} from "./models/list-ephemerides-response.js";
export {
  listGroundStationReservationsResponseSchema,
  type ListGroundStationReservationsResponse,
} from "./models/list-ground-station-reservations-response.js";
export {
  listGroundStationsResponseSchema,
  type ListGroundStationsResponse,
} from "./models/list-ground-stations-response.js";
export {
  listMissionProfilesResponseSchema,
  type ListMissionProfilesResponse,
} from "./models/list-mission-profiles-response.js";
export {
  listSatellitesResponseSchema,
  type ListSatellitesResponse,
} from "./models/list-satellites-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  maintenanceReservationDetailsSchema,
  type MaintenanceReservationDetails,
} from "./models/maintenance-reservation-details.js";
export { MaintenanceType, maintenanceTypeSchema } from "./models/maintenance-type.js";
export { minuteUsageRequestSchema, type MinuteUsageRequest } from "./models/minute-usage-request.js";
export {
  missionProfileIdResponseSchema,
  type MissionProfileIdResponse,
} from "./models/mission-profile-id-response.js";
export {
  missionProfileListItemSchema,
  type MissionProfileListItem,
} from "./models/mission-profile-list-item.js";
export { missionprofileRequestSchema, type MissionprofileRequest } from "./models/missionprofile-request.js";
export {
  missionprofileRequestUpdateMissionProfileSchema,
  type MissionprofileRequestUpdateMissionProfile,
} from "./models/missionprofile-request-update-mission-profile.js";
export { oemEphemerisSchema, type OemEphemeris } from "./models/oem-ephemeris.js";
export {
  oemProgramTrackSettingsSchema,
  type OemProgramTrackSettings,
} from "./models/oem-program-track-settings.js";
export { Polarization, polarizationSchema } from "./models/polarization.js";
export {
  PolarizationUplinkSpectrumConfig,
  polarizationUplinkSpectrumConfigSchema,
} from "./models/polarization-uplink-spectrum-config.js";
export { programTrackSettingsSchema, type ProgramTrackSettings } from "./models/program-track-settings.js";
export {
  rangedConnectionDetailsSchema,
  type RangedConnectionDetails,
} from "./models/ranged-connection-details.js";
export { rangedSocketAddressSchema, type RangedSocketAddress } from "./models/ranged-socket-address.js";
export { registerAgentResponseSchema, type RegisterAgentResponse } from "./models/register-agent-response.js";
export { reservationDetailsSchema, type ReservationDetails } from "./models/reservation-details.js";
export { ReservationType, reservationTypeSchema } from "./models/reservation-type.js";
export {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "./models/resource-in-use-exception.js";
export {
  resourceInUseExceptionErrorSchema,
  type ResourceInUseExceptionError,
} from "./models/resource-in-use-exception-error.js";
export {
  resourceLimitExceededExceptionSchema,
  type ResourceLimitExceededException,
} from "./models/resource-limit-exceeded-exception.js";
export {
  resourceLimitExceededExceptionErrorSchema,
  type ResourceLimitExceededExceptionError,
} from "./models/resource-limit-exceeded-exception-error.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { s3ObjectSchema, type S3Object } from "./models/s3-object.js";
export { s3RecordingConfigSchema, type S3RecordingConfig } from "./models/s3-recording-config.js";
export { s3RecordingDetailsSchema, type S3RecordingDetails } from "./models/s3-recording-details.js";
export { satelliteListItemSchema, type SatelliteListItem } from "./models/satellite-list-item.js";
export { securityDetailsSchema, type SecurityDetails } from "./models/security-details.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { socketAddressSchema, type SocketAddress } from "./models/socket-address.js";
export { sourceSchema, type Source } from "./models/source.js";
export {
  SourceAwsGroundStationSatelliteApi,
  sourceAwsGroundStationSatelliteApiSchema,
} from "./models/source-aws-ground-station-satellite-api.js";
export { spectrumConfigSchema, type SpectrumConfig } from "./models/spectrum-config.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusList, statusListSchema } from "./models/status-list.js";
export {
  StatusListAwsGroundStationEphemeridesApi,
  statusListAwsGroundStationEphemeridesApiSchema,
} from "./models/status-list-aws-ground-station-ephemerides-api.js";
export {
  StatusAwsGroundStationContactApi,
  statusAwsGroundStationContactApiSchema,
} from "./models/status-aws-ground-station-contact-api.js";
export {
  StatusAwsGroundStationEphemeridesApi,
  statusAwsGroundStationEphemeridesApiSchema,
} from "./models/status-aws-ground-station-ephemerides-api.js";
export {
  StatusComponentStatusData,
  statusComponentStatusDataSchema,
} from "./models/status-component-status-data.js";
export { StatusContactVersion, statusContactVersionSchema } from "./models/status-contact-version.js";
export { tleDataSchema, type TleData } from "./models/tle-data.js";
export { tleEphemerisSchema, type TleEphemeris } from "./models/tle-ephemeris.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { telemetrySinkConfigSchema, type TelemetrySinkConfig } from "./models/telemetry-sink-config.js";
export { telemetrySinkDataSchema, type TelemetrySinkData } from "./models/telemetry-sink-data.js";
export { timeAzElSchema, type TimeAzEl } from "./models/time-az-el.js";
export { timeRangeSchema, type TimeRange } from "./models/time-range.js";
export {
  tleProgramTrackSettingsSchema,
  type TleProgramTrackSettings,
} from "./models/tle-program-track-settings.js";
export { trackingConfigSchema, type TrackingConfig } from "./models/tracking-config.js";
export { trackingOverridesSchema, type TrackingOverrides } from "./models/tracking-overrides.js";
export { Unit, unitSchema } from "./models/unit.js";
export { Units, unitsSchema } from "./models/units.js";
export {
  UnitsFrequencyBandwidth,
  unitsFrequencyBandwidthSchema,
} from "./models/units-frequency-bandwidth.js";
export {
  updateAgentStatusResponseSchema,
  type UpdateAgentStatusResponse,
} from "./models/update-agent-status-response.js";
export { updateContactResponseSchema, type UpdateContactResponse } from "./models/update-contact-response.js";
export {
  uplinkAwsGroundStationAgentEndpointSchema,
  type UplinkAwsGroundStationAgentEndpoint,
} from "./models/uplink-aws-ground-station-agent-endpoint.js";
export {
  uplinkAwsGroundStationAgentEndpointDetailsSchema,
  type UplinkAwsGroundStationAgentEndpointDetails,
} from "./models/uplink-aws-ground-station-agent-endpoint-details.js";
export {
  uplinkConnectionDetailsSchema,
  type UplinkConnectionDetails,
} from "./models/uplink-connection-details.js";
export { uplinkDataflowDetailsSchema, type UplinkDataflowDetails } from "./models/uplink-dataflow-details.js";
export { uplinkEchoConfigSchema, type UplinkEchoConfig } from "./models/uplink-echo-config.js";
export { uplinkSpectrumConfigSchema, type UplinkSpectrumConfig } from "./models/uplink-spectrum-config.js";
export {
  ConfigTypeVariantFzpmzj,
  configTypeVariantFzpmzjSchema,
} from "./models/config-type-variant-fzpmzj.js";
export {
  ReservationTypeListGroundStationReservations,
  reservationTypeListGroundStationReservationsSchema,
} from "./models/reservation-type-list-ground-station-reservations.js";

export {
  CoreError as AmazonGroundStationError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDataflowEndpointGroupV2ResponseSchema,
  type CreateDataflowEndpointGroupV2Response,
} from "../models/create-dataflow-endpoint-group-v2-response.js";
import {
  dataflowEndpointGroupV2RequestSchema,
  type DataflowEndpointGroupV2Request,
} from "../models/dataflow-endpoint-group-v2-request.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import {
  getAgentTaskResponseUrlResponseSchema,
  type GetAgentTaskResponseUrlResponse,
} from "../models/get-agent-task-response-url-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import { listAntennasResponseSchema, type ListAntennasResponse } from "../models/list-antennas-response.js";
import {
  listGroundStationReservationsResponseSchema,
  type ListGroundStationReservationsResponse,
} from "../models/list-ground-station-reservations-response.js";
import {
  reservationTypeListGroundStationReservationsSchema,
  type ReservationTypeListGroundStationReservations,
} from "../models/reservation-type-list-ground-station-reservations.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dataflow Endpoint Group V2
   *
   * @remarks
   * Creates a DataflowEndpoint group containing the specified list of Ground Station Agent based
   * endpoints. The name field in each endpoint is used in your mission profile
   * DataflowEndpointConfig to specify which endpoints to use during a contact. When a contact uses
   * multiple DataflowEndpointConfig objects, each Config must match a DataflowEndpoint in the same
   * group.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateDataflowEndpointGroupV2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDataflowEndpointGroupV2(
    request: Operations.CreateDataflowEndpointGroupV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDataflowEndpointGroupV2Response, Operations.CreateDataflowEndpointGroupV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dataflowEndpointGroupV2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataflowEndpointGroupV2RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataflowEndpointGroupV2ResponseSchema },
        errorFactory: Operations.CreateDataflowEndpointGroupV2Error,
      },
      options,
    );
  }

  /**
   * Get Agent Task Response Url
   *
   * @remarks
   * For use by AWS Ground Station Agent and shouldn't be called directly. Gets a presigned URL for
   * uploading agent task response logs.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAgentTaskResponseUrlError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAgentTaskResponseUrl(
    request: Operations.GetAgentTaskResponseUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentTaskResponseUrlResponse, Operations.GetAgentTaskResponseUrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/agentResponseUrl/{agentId}/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "taskId", value: request.taskId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentTaskResponseUrlResponseSchema },
        errorFactory: Operations.GetAgentTaskResponseUrlError,
      },
      options,
    );
  }

  /**
   * List Antennas
   *
   * @remarks
   * Returns a list of antennas at a specified ground station.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAntennasError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAntennas(
    request: Operations.ListAntennasRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAntennasResponse, Operations.ListAntennasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groundstation/{groundStationId}/antenna"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "groundStationId", value: request.groundStationId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAntennasResponseSchema },
        errorFactory: Operations.ListAntennasError,
      },
      options,
    );
  }

  /**
   * List Ground Station Reservations
   *
   * @remarks
   * Returns a list of reservations for a specified ground station.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListGroundStationReservationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroundStationReservations(
    request: Operations.ListGroundStationReservationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGroundStationReservationsResponse, Operations.ListGroundStationReservationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groundstation/{groundStationId}/reservation"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "groundStationId", value: request.groundStationId, schema: s.string() }],
        query: [
          { name: "startTime", value: request.startTime, schema: s.string() },
          { name: "endTime", value: request.endTime, schema: s.string() },
          {
            name: "reservationTypes",
            value: request.reservationTypes,
            schema: s.optional(s.array(s.lazy(() => reservationTypeListGroundStationReservationsSchema))),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGroundStationReservationsResponseSchema },
        errorFactory: Operations.ListGroundStationReservationsError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateDataflowEndpointGroupV2Request = {
    body?: DataflowEndpointGroupV2Request;
  };

  export class CreateDataflowEndpointGroupV2Error extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataflowEndpointGroupV2Error> = [
      { on: 531, kind: "dependencyException", decode: { kind: "json", schema: dependencyExceptionSchema } },
      {
        on: 431,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 434,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type GetAgentTaskResponseUrlRequest = {
    /** UUID of agent requesting the response URL. */
    agentId: string;
    /** GUID of the agent task for which the response URL is being requested. */
    taskId: string;
  };

  export class GetAgentTaskResponseUrlError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentTaskResponseUrlError> = [
      { on: 531, kind: "dependencyException", decode: { kind: "json", schema: dependencyExceptionSchema } },
      {
        on: 431,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 434,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListAntennasRequest = {
    /** ID of a ground station. */
    groundStationId: string;
    /** Maximum number of antennas returned. */
    maxResults?: number;
    /**
     * Next token returned in the request of a previous ListAntennas call. Used to get the next page
     * of results.
     */
    nextToken?: string;
  };

  export class ListAntennasError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAntennasError> = [
      { on: 531, kind: "dependencyException", decode: { kind: "json", schema: dependencyExceptionSchema } },
      {
        on: 431,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
    ];
  }

  export type ListGroundStationReservationsRequest = {
    /** ID of a ground station. */
    groundStationId: string;
    /** Start time of the reservation window in UTC. */
    startTime: string;
    /** End time of the reservation window in UTC. */
    endTime: string;
    /** Types of reservations to filter by. */
    reservationTypes?: ReservationTypeListGroundStationReservations[];
    /** Maximum number of ground station reservations returned. */
    maxResults?: number;
    /**
     * Next token returned in the request of a previous ListGroundStationReservations call. Used to
     * get the next page of results.
     */
    nextToken?: string;
  };

  export class ListGroundStationReservationsError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroundStationReservationsError> = [
      { on: 531, kind: "dependencyException", decode: { kind: "json", schema: dependencyExceptionSchema } },
      {
        on: 431,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
    ];
  }
}

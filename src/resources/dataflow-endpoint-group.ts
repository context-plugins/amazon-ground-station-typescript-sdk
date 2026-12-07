import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  dataflowEndpointGroupIdResponseSchema,
  type DataflowEndpointGroupIdResponse,
} from "../models/dataflow-endpoint-group-id-response.js";
import {
  dataflowEndpointGroupRequestSchema,
  type DataflowEndpointGroupRequest,
} from "../models/dataflow-endpoint-group-request.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import {
  getDataflowEndpointGroupResponseSchema,
  type GetDataflowEndpointGroupResponse,
} from "../models/get-dataflow-endpoint-group-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listDataflowEndpointGroupsResponseSchema,
  type ListDataflowEndpointGroupsResponse,
} from "../models/list-dataflow-endpoint-groups-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class DataflowEndpointGroup {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dataflow Endpoint Group
   *
   * @remarks
   * Creates a DataflowEndpoint group containing the specified list of DataflowEndpoint objects. The
   * name field in each endpoint is used in your mission profile DataflowEndpointConfig to specify
   * which endpoints to use during a contact. When a contact uses multiple DataflowEndpointConfig
   * objects, each Config must match a DataflowEndpoint in the same group.
   *
   * @returns Success
   *
   * @throws {@link DataflowEndpointGroup.CreateDataflowEndpointGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDataflowEndpointGroup(
    request: DataflowEndpointGroup.CreateDataflowEndpointGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DataflowEndpointGroupIdResponse, DataflowEndpointGroup.CreateDataflowEndpointGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dataflowEndpointGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataflowEndpointGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dataflowEndpointGroupIdResponseSchema },
        errorFactory: DataflowEndpointGroup.CreateDataflowEndpointGroupError,
      },
      options,
    );
  }

  /**
   * Delete Dataflow Endpoint Group
   *
   * @remarks
   * Deletes a dataflow endpoint group.
   *
   * @returns Success
   *
   * @throws {@link DataflowEndpointGroup.DeleteDataflowEndpointGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDataflowEndpointGroup(
    request: DataflowEndpointGroup.DeleteDataflowEndpointGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DataflowEndpointGroupIdResponse, DataflowEndpointGroup.DeleteDataflowEndpointGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dataflowEndpointGroup/{dataflowEndpointGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "dataflowEndpointGroupId", value: request.dataflowEndpointGroupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dataflowEndpointGroupIdResponseSchema },
        errorFactory: DataflowEndpointGroup.DeleteDataflowEndpointGroupError,
      },
      options,
    );
  }

  /**
   * Get Dataflow Endpoint Group
   *
   * @remarks
   * Returns the dataflow endpoint group.
   *
   * @returns Success
   *
   * @throws {@link DataflowEndpointGroup.GetDataflowEndpointGroupError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDataflowEndpointGroup(
    request: DataflowEndpointGroup.GetDataflowEndpointGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataflowEndpointGroupResponse, DataflowEndpointGroup.GetDataflowEndpointGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dataflowEndpointGroup/{dataflowEndpointGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "dataflowEndpointGroupId", value: request.dataflowEndpointGroupId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataflowEndpointGroupResponseSchema },
        errorFactory: DataflowEndpointGroup.GetDataflowEndpointGroupError,
      },
      options,
    );
  }

  /**
   * List Dataflow Endpoint Groups
   *
   * @remarks
   * Returns a list of DataflowEndpoint groups.
   *
   * @returns Success
   *
   * @throws {@link DataflowEndpointGroup.ListDataflowEndpointGroupsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDataflowEndpointGroups(
    request: DataflowEndpointGroup.ListDataflowEndpointGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDataflowEndpointGroupsResponse, DataflowEndpointGroup.ListDataflowEndpointGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dataflowEndpointGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataflowEndpointGroupsResponseSchema },
        errorFactory: DataflowEndpointGroup.ListDataflowEndpointGroupsError,
      },
      options,
    );
  }
}

export namespace DataflowEndpointGroup {
  export type CreateDataflowEndpointGroupRequest = {
    body?: DataflowEndpointGroupRequest;
  };

  export class CreateDataflowEndpointGroupError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataflowEndpointGroupError> = [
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

  export type DeleteDataflowEndpointGroupRequest = {
    /** UUID of a dataflow endpoint group. */
    dataflowEndpointGroupId: string;
  };

  export class DeleteDataflowEndpointGroupError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataflowEndpointGroupError> = [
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

  export type GetDataflowEndpointGroupRequest = {
    /** UUID of a dataflow endpoint group. */
    dataflowEndpointGroupId: string;
  };

  export class GetDataflowEndpointGroupError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataflowEndpointGroupError> = [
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

  export type ListDataflowEndpointGroupsRequest = {
    /** Maximum number of dataflow endpoint groups returned. */
    maxResults?: number;
    /**
     * Next token returned in the request of a previous ListDataflowEndpointGroups call. Used to get
     * the next page of results.
     */
    nextToken?: string;
  };

  export class ListDataflowEndpointGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataflowEndpointGroupsError> = [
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
}

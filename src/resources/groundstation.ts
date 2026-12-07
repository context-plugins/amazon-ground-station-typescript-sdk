import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listGroundStationsResponseSchema,
  type ListGroundStationsResponse,
} from "../models/list-ground-stations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class Groundstation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Ground Stations
   *
   * @remarks
   * Returns a list of ground stations.
   *
   * @returns Success
   *
   * @throws {@link Groundstation.ListGroundStationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroundStations(
    request: Groundstation.ListGroundStationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGroundStationsResponse, Groundstation.ListGroundStationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groundstation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "satelliteId", value: request.satelliteId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGroundStationsResponseSchema },
        errorFactory: Groundstation.ListGroundStationsError,
      },
      options,
    );
  }
}

export namespace Groundstation {
  export type ListGroundStationsRequest = {
    /** Satellite ID to retrieve on-boarded ground stations. */
    satelliteId?: string;
    /** Maximum number of ground stations returned. */
    maxResults?: number;
    /** Next token that can be supplied in the next call to get the next page of ground stations. */
    nextToken?: string;
  };

  export class ListGroundStationsError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroundStationsError> = [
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

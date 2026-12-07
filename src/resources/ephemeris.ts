import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import {
  describeEphemerisResponseSchema,
  type DescribeEphemerisResponse,
} from "../models/describe-ephemeris-response.js";
import { ephemerisIdResponseSchema, type EphemerisIdResponse } from "../models/ephemeris-id-response.js";
import {
  ephemerisRequestUpdateEphemerisSchema,
  type EphemerisRequestUpdateEphemeris,
} from "../models/ephemeris-request-update-ephemeris.js";
import { ephemerisRequestSchema, type EphemerisRequest } from "../models/ephemeris-request.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class Ephemeris {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ephemeris
   *
   * @remarks
   * Create an ephemeris with your specified EphemerisData.
   *
   * @returns Success
   *
   * @throws {@link Ephemeris.CreateEphemerisError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEphemeris(
    request: Ephemeris.CreateEphemerisRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EphemerisIdResponse, Ephemeris.CreateEphemerisError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ephemeris"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => ephemerisRequestSchema)) },
      },
      {
        success: { kind: "json", schema: ephemerisIdResponseSchema },
        errorFactory: Ephemeris.CreateEphemerisError,
      },
      options,
    );
  }

  /**
   * Delete Ephemeris
   *
   * @remarks
   * Delete an ephemeris.
   *
   * @returns Success
   *
   * @throws {@link Ephemeris.DeleteEphemerisError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEphemeris(
    request: Ephemeris.DeleteEphemerisRequest,
    options?: RequestOptions,
  ): ApiPromise<EphemerisIdResponse, Ephemeris.DeleteEphemerisError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ephemeris/{ephemerisId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ephemerisId", value: request.ephemerisId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ephemerisIdResponseSchema },
        errorFactory: Ephemeris.DeleteEphemerisError,
      },
      options,
    );
  }

  /**
   * Describe Ephemeris
   *
   * @remarks
   * Retrieve information about an existing ephemeris.
   *
   * @returns Success
   *
   * @throws {@link Ephemeris.DescribeEphemerisError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEphemeris(
    request: Ephemeris.DescribeEphemerisRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeEphemerisResponse, Ephemeris.DescribeEphemerisError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ephemeris/{ephemerisId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ephemerisId", value: request.ephemerisId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeEphemerisResponseSchema },
        errorFactory: Ephemeris.DescribeEphemerisError,
      },
      options,
    );
  }

  /**
   * Update Ephemeris
   *
   * @remarks
   * Update an existing ephemeris.
   *
   * @returns Success
   *
   * @throws {@link Ephemeris.UpdateEphemerisError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEphemeris(
    request: Ephemeris.UpdateEphemerisRequest,
    options?: RequestOptions,
  ): ApiPromise<EphemerisIdResponse, Ephemeris.UpdateEphemerisError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ephemeris/{ephemerisId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ephemerisId", value: request.ephemerisId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ephemerisRequestUpdateEphemerisSchema)),
        },
      },
      {
        success: { kind: "json", schema: ephemerisIdResponseSchema },
        errorFactory: Ephemeris.UpdateEphemerisError,
      },
      options,
    );
  }
}

export namespace Ephemeris {
  export type CreateEphemerisRequest = {
    body?: EphemerisRequest;
  };

  export class CreateEphemerisError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEphemerisError> = [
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

  export type DeleteEphemerisRequest = {
    /** The AWS Ground Station ephemeris ID. */
    ephemerisId: string;
  };

  export class DeleteEphemerisError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEphemerisError> = [
      { on: 531, kind: "dependencyException", decode: { kind: "json", schema: dependencyExceptionSchema } },
      {
        on: 431,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceInUseException",
        decode: { kind: "json", schema: resourceInUseExceptionSchema },
      },
      {
        on: 434,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeEphemerisRequest = {
    /** The AWS Ground Station ephemeris ID. */
    ephemerisId: string;
  };

  export class DescribeEphemerisError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEphemerisError> = [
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

  export type UpdateEphemerisRequest = {
    /** The AWS Ground Station ephemeris ID. */
    ephemerisId: string;
    body?: EphemerisRequestUpdateEphemeris;
  };

  export class UpdateEphemerisError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEphemerisError> = [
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

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { configIdResponseSchema, type ConfigIdResponse } from "../models/config-id-response.js";
import {
  configRequestUpdateConfigSchema,
  type ConfigRequestUpdateConfig,
} from "../models/config-request-update-config.js";
import { configRequestSchema, type ConfigRequest } from "../models/config-request.js";
import {
  configTypeVariantFzpmzjSchema,
  type ConfigTypeVariantFzpmzj,
} from "../models/config-type-variant-fzpmzj.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import { getConfigResponseSchema, type GetConfigResponse } from "../models/get-config-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import { listConfigsResponseSchema, type ListConfigsResponse } from "../models/list-configs-response.js";
import {
  resourceLimitExceededExceptionSchema,
  type ResourceLimitExceededException,
} from "../models/resource-limit-exceeded-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class Config {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Config
   *
   * @remarks
   * Creates a Config with the specified configData parameters. Only one type of configData can be
   * specified.
   *
   * @returns Success
   *
   * @throws {@link Config.CreateConfigError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConfig(
    request: Config.CreateConfigRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ConfigIdResponse, Config.CreateConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/config"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => configRequestSchema)) },
      },
      {
        success: { kind: "json", schema: configIdResponseSchema },
        errorFactory: Config.CreateConfigError,
      },
      options,
    );
  }

  /**
   * Delete Config
   *
   * @remarks
   * Deletes a Config.
   *
   * @returns Success
   *
   * @throws {@link Config.DeleteConfigError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConfig(
    request: Config.DeleteConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<ConfigIdResponse, Config.DeleteConfigError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/config/{configType}/{configId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configId", value: request.configId, schema: s.string() },
          { name: "configType", value: request.configType, schema: configTypeVariantFzpmzjSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: configIdResponseSchema },
        errorFactory: Config.DeleteConfigError,
      },
      options,
    );
  }

  /**
   * Get Config
   *
   * @remarks
   * Returns Config information. Only one Config response can be returned.
   *
   * @returns Success
   *
   * @throws {@link Config.GetConfigError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConfig(
    request: Config.GetConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConfigResponse, Config.GetConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/config/{configType}/{configId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configId", value: request.configId, schema: s.string() },
          { name: "configType", value: request.configType, schema: configTypeVariantFzpmzjSchema },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfigResponseSchema },
        errorFactory: Config.GetConfigError,
      },
      options,
    );
  }

  /**
   * List Configs
   *
   * @remarks
   * Returns a list of Config objects.
   *
   * @returns Success
   *
   * @throws {@link Config.ListConfigsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConfigs(
    request: Config.ListConfigsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListConfigsResponse, Config.ListConfigsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/config"),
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
        success: { kind: "json", schema: listConfigsResponseSchema },
        errorFactory: Config.ListConfigsError,
      },
      options,
    );
  }

  /**
   * Update Config
   *
   * @remarks
   * Updates the Config used when scheduling contacts. Updating a Config will not update the
   * execution parameters for existing future contacts scheduled with this Config.
   *
   * @returns Success
   *
   * @throws {@link Config.UpdateConfigError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConfig(
    request: Config.UpdateConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<ConfigIdResponse, Config.UpdateConfigError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/config/{configType}/{configId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configId", value: request.configId, schema: s.string() },
          { name: "configType", value: request.configType, schema: configTypeVariantFzpmzjSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configRequestUpdateConfigSchema)),
        },
      },
      {
        success: { kind: "json", schema: configIdResponseSchema },
        errorFactory: Config.UpdateConfigError,
      },
      options,
    );
  }
}

export namespace Config {
  export type CreateConfigRequest = {
    body?: ConfigRequest;
  };

  export class CreateConfigError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceLimitExceededException", ResourceLimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfigError> = [
      { on: 531, kind: "dependencyException", decode: { kind: "json", schema: dependencyExceptionSchema } },
      {
        on: 431,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "resourceLimitExceededException",
        decode: { kind: "json", schema: resourceLimitExceededExceptionSchema },
      },
      {
        on: 434,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteConfigRequest = {
    /** UUID of a Config. */
    configId: string;
    /** Type of a Config. */
    configType: ConfigTypeVariantFzpmzj;
  };

  export class DeleteConfigError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfigError> = [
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

  export type GetConfigRequest = {
    /** UUID of a Config. */
    configId: string;
    /** Type of a Config. */
    configType: ConfigTypeVariantFzpmzj;
  };

  export class GetConfigError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfigError> = [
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

  export type ListConfigsRequest = {
    /** Maximum number of Configs returned. */
    maxResults?: number;
    /**
     * Next token returned in the request of a previous ListConfigs call. Used to get the next page
     * of results.
     */
    nextToken?: string;
  };

  export class ListConfigsError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfigsError> = [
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

  export type UpdateConfigRequest = {
    /** UUID of a Config. */
    configId: string;
    /** Type of a Config. */
    configType: ConfigTypeVariantFzpmzj;
    body?: ConfigRequestUpdateConfig;
  };

  export class UpdateConfigError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfigError> = [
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

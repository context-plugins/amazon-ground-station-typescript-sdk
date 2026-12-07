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
  getMinuteUsageResponseSchema,
  type GetMinuteUsageResponse,
} from "../models/get-minute-usage-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import { minuteUsageRequestSchema, type MinuteUsageRequest } from "../models/minute-usage-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class MinuteUsage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Minute Usage
   *
   * @remarks
   * Returns the number of reserved minutes used by account.
   *
   * @returns Success
   *
   * @throws {@link MinuteUsage.GetMinuteUsageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMinuteUsage(
    request: MinuteUsage.GetMinuteUsageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetMinuteUsageResponse, MinuteUsage.GetMinuteUsageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/minute-usage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => minuteUsageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMinuteUsageResponseSchema },
        errorFactory: MinuteUsage.GetMinuteUsageError,
      },
      options,
    );
  }
}

export namespace MinuteUsage {
  export type GetMinuteUsageRequest = {
    body?: MinuteUsageRequest;
  };

  export class GetMinuteUsageError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMinuteUsageError> = [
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

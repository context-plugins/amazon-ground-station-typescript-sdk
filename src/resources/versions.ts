import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  contactVersionsRequestSchema,
  type ContactVersionsRequest,
} from "../models/contact-versions-request.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import {
  describeContactVersionResponseSchema,
  type DescribeContactVersionResponse,
} from "../models/describe-contact-version-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listContactVersionsResponseSchema,
  type ListContactVersionsResponse,
} from "../models/list-contact-versions-response.js";
import {
  resourceLimitExceededExceptionSchema,
  type ResourceLimitExceededException,
} from "../models/resource-limit-exceeded-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateContactResponseSchema,
  type UpdateContactResponse,
} from "../models/update-contact-response.js";
import type { Servers } from "../servers.js";

export class Versions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Contact Version
   *
   * @remarks
   * Describes a specific version of a contact.
   *
   * @returns Success
   *
   * @throws {@link Versions.DescribeContactVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeContactVersion(
    request: Versions.DescribeContactVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeContactVersionResponse, Versions.DescribeContactVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact/{contactId}/versions/{versionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeContactVersionResponseSchema },
        errorFactory: Versions.DescribeContactVersionError,
      },
      options,
    );
  }

  /**
   * List Contact Versions
   *
   * @remarks
   * Returns a list of versions for a specified contact.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListContactVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listContactVersions(
    request: Versions.ListContactVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactVersionsResponse, Versions.ListContactVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact/{contactId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactVersionsResponseSchema },
        errorFactory: Versions.ListContactVersionsError,
      },
      options,
    );
  }

  /**
   * Update Contact
   *
   * @remarks
   * Updates a specific contact.
   *
   * @returns Success
   *
   * @throws {@link Versions.UpdateContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateContact(
    request: Versions.UpdateContactRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateContactResponse, Versions.UpdateContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/{contactId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateContactResponseSchema },
        errorFactory: Versions.UpdateContactError,
      },
      options,
    );
  }
}

export namespace Versions {
  export type DescribeContactVersionRequest = {
    /** UUID of a contact. */
    contactId: string;
    /** Version ID of a contact. */
    versionId: number;
  };

  export class DescribeContactVersionError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContactVersionError> = [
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

  export type ListContactVersionsRequest = {
    /** UUID of a contact. */
    contactId: string;
    /** Maximum number of contact versions returned. */
    maxResults?: number;
    /**
     * Next token returned in the request of a previous ListContactVersions call. Used to get the
     * next page of results.
     */
    nextToken?: string;
  };

  export class ListContactVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactVersionsError> = [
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

  export type UpdateContactRequest = {
    /** UUID of a contact. */
    contactId: string;
    body?: ContactVersionsRequest;
  };

  export class UpdateContactError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceLimitExceededException", ResourceLimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactError> = [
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
}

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
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Returns a list of tags for a specified resource.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Tags.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, Tags.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: Tags.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns a tag to a resource.
   *
   * @returns Success
   *
   * @throws {@link Tags.TagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Tags.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deassigns a resource tag.
   *
   * @returns Success
   *
   * @throws {@link Tags.UntagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Tags.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Tags {
  export type ListTagsForResourceRequest = {
    /** ARN of a resource. */
    resourceArn: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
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

  export type TagResourceRequest = {
    /** ARN of a resource tag. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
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

  export type UntagResourceRequest = {
    /** ARN of a resource. */
    resourceArn: string;
    /** Keys of a resource tag. */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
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

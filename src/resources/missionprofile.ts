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
  getMissionProfileResponseSchema,
  type GetMissionProfileResponse,
} from "../models/get-mission-profile-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listMissionProfilesResponseSchema,
  type ListMissionProfilesResponse,
} from "../models/list-mission-profiles-response.js";
import {
  missionProfileIdResponseSchema,
  type MissionProfileIdResponse,
} from "../models/mission-profile-id-response.js";
import {
  missionprofileRequestUpdateMissionProfileSchema,
  type MissionprofileRequestUpdateMissionProfile,
} from "../models/missionprofile-request-update-mission-profile.js";
import { missionprofileRequestSchema, type MissionprofileRequest } from "../models/missionprofile-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class Missionprofile {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Mission Profile
   *
   * @remarks
   * Creates a mission profile. dataflowEdges is a list of lists of strings. Each lower level list
   * of strings has two elements: a from ARN and a to ARN.
   *
   * @returns Success
   *
   * @throws {@link Missionprofile.CreateMissionProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMissionProfile(
    request: Missionprofile.CreateMissionProfileRequest = {},
    options?: RequestOptions,
  ): ApiPromise<MissionProfileIdResponse, Missionprofile.CreateMissionProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/missionprofile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => missionprofileRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: missionProfileIdResponseSchema },
        errorFactory: Missionprofile.CreateMissionProfileError,
      },
      options,
    );
  }

  /**
   * Delete Mission Profile
   *
   * @remarks
   * Deletes a mission profile.
   *
   * @returns Success
   *
   * @throws {@link Missionprofile.DeleteMissionProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMissionProfile(
    request: Missionprofile.DeleteMissionProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<MissionProfileIdResponse, Missionprofile.DeleteMissionProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/missionprofile/{missionProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "missionProfileId", value: request.missionProfileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: missionProfileIdResponseSchema },
        errorFactory: Missionprofile.DeleteMissionProfileError,
      },
      options,
    );
  }

  /**
   * Get Mission Profile
   *
   * @remarks
   * Returns a mission profile.
   *
   * @returns Success
   *
   * @throws {@link Missionprofile.GetMissionProfileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMissionProfile(
    request: Missionprofile.GetMissionProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMissionProfileResponse, Missionprofile.GetMissionProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/missionprofile/{missionProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "missionProfileId", value: request.missionProfileId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMissionProfileResponseSchema },
        errorFactory: Missionprofile.GetMissionProfileError,
      },
      options,
    );
  }

  /**
   * List Mission Profiles
   *
   * @remarks
   * Returns a list of mission profiles.
   *
   * @returns Success
   *
   * @throws {@link Missionprofile.ListMissionProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMissionProfiles(
    request: Missionprofile.ListMissionProfilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMissionProfilesResponse, Missionprofile.ListMissionProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/missionprofile"),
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
        success: { kind: "json", schema: listMissionProfilesResponseSchema },
        errorFactory: Missionprofile.ListMissionProfilesError,
      },
      options,
    );
  }

  /**
   * Update Mission Profile
   *
   * @remarks
   * Updates a mission profile. Updating a mission profile will not update the execution parameters
   * for existing future contacts.
   *
   * @returns Success
   *
   * @throws {@link Missionprofile.UpdateMissionProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMissionProfile(
    request: Missionprofile.UpdateMissionProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<MissionProfileIdResponse, Missionprofile.UpdateMissionProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/missionprofile/{missionProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "missionProfileId", value: request.missionProfileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => missionprofileRequestUpdateMissionProfileSchema)),
        },
      },
      {
        success: { kind: "json", schema: missionProfileIdResponseSchema },
        errorFactory: Missionprofile.UpdateMissionProfileError,
      },
      options,
    );
  }
}

export namespace Missionprofile {
  export type CreateMissionProfileRequest = {
    body?: MissionprofileRequest;
  };

  export class CreateMissionProfileError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMissionProfileError> = [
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

  export type DeleteMissionProfileRequest = {
    /** UUID of a mission profile. */
    missionProfileId: string;
  };

  export class DeleteMissionProfileError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMissionProfileError> = [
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

  export type GetMissionProfileRequest = {
    /** UUID of a mission profile. */
    missionProfileId: string;
  };

  export class GetMissionProfileError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMissionProfileError> = [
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

  export type ListMissionProfilesRequest = {
    /** Maximum number of mission profiles returned. */
    maxResults?: number;
    /**
     * Next token returned in the request of a previous ListMissionProfiles call. Used to get the
     * next page of results.
     */
    nextToken?: string;
  };

  export class ListMissionProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMissionProfilesError> = [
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

  export type UpdateMissionProfileRequest = {
    /** UUID of a mission profile. */
    missionProfileId: string;
    body?: MissionprofileRequestUpdateMissionProfile;
  };

  export class UpdateMissionProfileError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMissionProfileError> = [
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

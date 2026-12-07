import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  agentRequestUpdateAgentStatusSchema,
  type AgentRequestUpdateAgentStatus,
} from "../models/agent-request-update-agent-status.js";
import { agentRequestSchema, type AgentRequest } from "../models/agent-request.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import {
  getAgentConfigurationResponseSchema,
  type GetAgentConfigurationResponse,
} from "../models/get-agent-configuration-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  registerAgentResponseSchema,
  type RegisterAgentResponse,
} from "../models/register-agent-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateAgentStatusResponseSchema,
  type UpdateAgentStatusResponse,
} from "../models/update-agent-status-response.js";
import type { Servers } from "../servers.js";

export class Agent {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Agent Configuration
   *
   * @remarks
   * For use by AWS Ground Station Agent and shouldn't be called directly. Gets the latest
   * configuration information for a registered agent.
   *
   * @returns Success
   *
   * @throws {@link Agent.GetAgentConfigurationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAgentConfiguration(
    request: Agent.GetAgentConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentConfigurationResponse, Agent.GetAgentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/agent/{agentId}/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentConfigurationResponseSchema },
        errorFactory: Agent.GetAgentConfigurationError,
      },
      options,
    );
  }

  /**
   * Register Agent
   *
   * @remarks
   * For use by AWS Ground Station Agent and shouldn't be called directly. Registers a new agent
   * with AWS Ground Station.
   *
   * @returns Success
   *
   * @throws {@link Agent.RegisterAgentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerAgent(
    request: Agent.RegisterAgentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterAgentResponse, Agent.RegisterAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/agent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => agentRequestSchema)) },
      },
      {
        success: { kind: "json", schema: registerAgentResponseSchema },
        errorFactory: Agent.RegisterAgentError,
      },
      options,
    );
  }

  /**
   * Update Agent Status
   *
   * @remarks
   * For use by AWS Ground Station Agent and shouldn't be called directly. Update the status of the
   * agent.
   *
   * @returns Success
   *
   * @throws {@link Agent.UpdateAgentStatusError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAgentStatus(
    request: Agent.UpdateAgentStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentStatusResponse, Agent.UpdateAgentStatusError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/agent/{agentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentRequestUpdateAgentStatusSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentStatusResponseSchema },
        errorFactory: Agent.UpdateAgentStatusError,
      },
      options,
    );
  }
}

export namespace Agent {
  export type GetAgentConfigurationRequest = {
    /** UUID of agent to get configuration information for. */
    agentId: string;
  };

  export class GetAgentConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentConfigurationError> = [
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

  export type RegisterAgentRequest = {
    body?: AgentRequest;
  };

  export class RegisterAgentError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterAgentError> = [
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

  export type UpdateAgentStatusRequest = {
    /** UUID of agent to update. */
    agentId: string;
    body?: AgentRequestUpdateAgentStatus;
  };

  export class UpdateAgentStatusError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentStatusError> = [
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

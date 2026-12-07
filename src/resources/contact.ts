import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { contactIdResponseSchema, type ContactIdResponse } from "../models/contact-id-response.js";
import { contactRequestSchema, type ContactRequest } from "../models/contact-request.js";
import { contactsRequestSchema, type ContactsRequest } from "../models/contacts-request.js";
import { dependencyExceptionSchema, type DependencyException } from "../models/dependency-exception.js";
import {
  describeContactResponseSchema,
  type DescribeContactResponse,
} from "../models/describe-contact-response.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import { listContactsResponseSchema, type ListContactsResponse } from "../models/list-contacts-response.js";
import {
  resourceLimitExceededExceptionSchema,
  type ResourceLimitExceededException,
} from "../models/resource-limit-exceeded-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class Contact {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Contact
   *
   * @remarks
   * Cancels or stops a contact with a specified contact ID based on its position in the contact
   * lifecycle. For contacts that: Have yet to start, the contact will be cancelled. Have started
   * but have yet to finish, the contact will be stopped.
   *
   * @returns Success
   *
   * @throws {@link Contact.CancelContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelContact(
    request: Contact.CancelContactRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactIdResponse, Contact.CancelContactError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contact/{contactId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactIdResponseSchema },
        errorFactory: Contact.CancelContactError,
      },
      options,
    );
  }

  /**
   * Describe Contact
   *
   * @remarks
   * Describes an existing contact.
   *
   * @returns Success
   *
   * @throws {@link Contact.DescribeContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeContact(
    request: Contact.DescribeContactRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeContactResponse, Contact.DescribeContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact/{contactId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeContactResponseSchema },
        errorFactory: Contact.DescribeContactError,
      },
      options,
    );
  }

  /**
   * List Contacts
   *
   * @remarks
   * Returns a list of contacts. If statusList contains AVAILABLE, the request must include
   * groundStation, missionprofileArn, and satelliteArn.
   *
   * @returns Success
   *
   * @throws {@link Contact.ListContactsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listContacts(
    request: Contact.ListContactsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListContactsResponse, Contact.ListContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contacts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => contactsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listContactsResponseSchema },
        errorFactory: Contact.ListContactsError,
      },
      options,
    );
  }

  /**
   * Reserve Contact
   *
   * @remarks
   * Reserves a contact using specified parameters.
   *
   * @returns Success
   *
   * @throws {@link Contact.ReserveContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGroundStationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  reserveContact(
    request: Contact.ReserveContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactIdResponse, Contact.ReserveContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => contactRequestSchema)) },
      },
      {
        success: { kind: "json", schema: contactIdResponseSchema },
        errorFactory: Contact.ReserveContactError,
      },
      options,
    );
  }
}

export namespace Contact {
  export type CancelContactRequest = {
    /** UUID of a contact. */
    contactId: string;
  };

  export class CancelContactError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelContactError> = [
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

  export type DescribeContactRequest = {
    /** UUID of a contact. */
    contactId: string;
  };

  export class DescribeContactError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContactError> = [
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

  export type ListContactsRequest = {
    body?: ContactsRequest;
  };

  export class ListContactsError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactsError> = [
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

  export type ReserveContactRequest = {
    body?: ContactRequest;
  };

  export class ReserveContactError extends ApiError {
    declare readonly payload:
      | Declared<"dependencyException", DependencyException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceLimitExceededException", ResourceLimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReserveContactError> = [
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

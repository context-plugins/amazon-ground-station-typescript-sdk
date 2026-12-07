<!-- Generated file — do not edit; regenerated with the SDK. -->

# Contact — operations

Accessor: `client.contact` · Source: `src/resources/contact.ts` · 4 operations · Request and error types: namespace `Contact`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelContact

- **Signature**: `cancelContact(request: Contact.CancelContactRequest, options?: RequestOptions): ApiPromise<ContactIdResponse, Contact.CancelContactError>`
- **Wire**: `DELETE /contact/{contactId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Contact.CancelContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contact.CancelContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactIdResponse` | `contactIdResponseSchema` | `src/models/contact-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeContact

- **Signature**: `describeContact(request: Contact.DescribeContactRequest, options?: RequestOptions): ApiPromise<DescribeContactResponse, Contact.DescribeContactError>`
- **Wire**: `GET /contact/{contactId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Contact.DescribeContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contact.DescribeContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactResponse` | `describeContactResponseSchema` | `src/models/describe-contact-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listContacts

- **Signature**: `listContacts(request?: Contact.ListContactsRequest, options?: RequestOptions): ApiPromise<ListContactsResponse, Contact.ListContactsError>`
- **Wire**: `POST /contacts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListContactsResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Contact.ListContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contact.ListContactsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsRequest` | `contactsRequestSchema` | `src/models/contacts-request.ts` |
| `ListContactsResponse` | `listContactsResponseSchema` | `src/models/list-contacts-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### reserveContact

- **Signature**: `reserveContact(request?: Contact.ReserveContactRequest, options?: RequestOptions): ApiPromise<ContactIdResponse, Contact.ReserveContactError>`
- **Wire**: `POST /contact`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Contact.ReserveContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceLimitExceededException"` [429] `ResourceLimitExceededException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contact.ReserveContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactRequest` | `contactRequestSchema` | `src/models/contact-request.ts` |
| `ContactIdResponse` | `contactIdResponseSchema` | `src/models/contact-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceLimitExceededException` | `resourceLimitExceededExceptionSchema` | `src/models/resource-limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


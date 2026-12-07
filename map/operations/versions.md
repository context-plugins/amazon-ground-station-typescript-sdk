<!-- Generated file — do not edit; regenerated with the SDK. -->

# Versions — operations

Accessor: `client.versions` · Source: `src/resources/versions.ts` · 3 operations · Request and error types: namespace `Versions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeContactVersion

- **Signature**: `describeContactVersion(request: Versions.DescribeContactVersionRequest, options?: RequestOptions): ApiPromise<DescribeContactVersionResponse, Versions.DescribeContactVersionError>`
- **Wire**: `GET /contact/{contactId}/versions/{versionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactVersionResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Versions.DescribeContactVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.DescribeContactVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `versionId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactVersionResponse` | `describeContactVersionResponseSchema` | `src/models/describe-contact-version-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listContactVersions

- **Signature**: `listContactVersions(request: Versions.ListContactVersionsRequest, options?: RequestOptions): ApiPromise<ListContactVersionsResponse, Versions.ListContactVersionsError>`
- **Wire**: `GET /contact/{contactId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListContactVersionsResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Versions.ListContactVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListContactVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListContactVersionsResponse` | `listContactVersionsResponseSchema` | `src/models/list-contact-versions-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateContact

- **Signature**: `updateContact(request: Versions.UpdateContactRequest, options?: RequestOptions): ApiPromise<UpdateContactResponse, Versions.UpdateContactError>`
- **Wire**: `POST /contact/{contactId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateContactResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Versions.UpdateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceLimitExceededException"` [429] `ResourceLimitExceededException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.UpdateContactRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `body` | `body` | `ContactVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactVersionsRequest` | `contactVersionsRequestSchema` | `src/models/contact-versions-request.ts` |
| `UpdateContactResponse` | `updateContactResponseSchema` | `src/models/update-contact-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceLimitExceededException` | `resourceLimitExceededExceptionSchema` | `src/models/resource-limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ephemeris — operations

Accessor: `client.ephemeris` · Source: `src/resources/ephemeris.ts` · 4 operations · Request and error types: namespace `Ephemeris`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEphemeris

- **Signature**: `createEphemeris(request?: Ephemeris.CreateEphemerisRequest, options?: RequestOptions): ApiPromise<EphemerisIdResponse, Ephemeris.CreateEphemerisError>`
- **Wire**: `POST /ephemeris`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EphemerisIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Ephemeris.CreateEphemerisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ephemeris.CreateEphemerisRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EphemerisRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EphemerisRequest` | `ephemerisRequestSchema` | `src/models/ephemeris-request.ts` |
| `EphemerisIdResponse` | `ephemerisIdResponseSchema` | `src/models/ephemeris-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteEphemeris

- **Signature**: `deleteEphemeris(request: Ephemeris.DeleteEphemerisRequest, options?: RequestOptions): ApiPromise<EphemerisIdResponse, Ephemeris.DeleteEphemerisError>`
- **Wire**: `DELETE /ephemeris/{ephemerisId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EphemerisIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Ephemeris.DeleteEphemerisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceInUseException"` [409] `ResourceInUseException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ephemeris.DeleteEphemerisRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ephemerisId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EphemerisIdResponse` | `ephemerisIdResponseSchema` | `src/models/ephemeris-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeEphemeris

- **Signature**: `describeEphemeris(request: Ephemeris.DescribeEphemerisRequest, options?: RequestOptions): ApiPromise<DescribeEphemerisResponse, Ephemeris.DescribeEphemerisError>`
- **Wire**: `GET /ephemeris/{ephemerisId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEphemerisResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Ephemeris.DescribeEphemerisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ephemeris.DescribeEphemerisRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ephemerisId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeEphemerisResponse` | `describeEphemerisResponseSchema` | `src/models/describe-ephemeris-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateEphemeris

- **Signature**: `updateEphemeris(request: Ephemeris.UpdateEphemerisRequest, options?: RequestOptions): ApiPromise<EphemerisIdResponse, Ephemeris.UpdateEphemerisError>`
- **Wire**: `PUT /ephemeris/{ephemerisId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EphemerisIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Ephemeris.UpdateEphemerisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ephemeris.UpdateEphemerisRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ephemerisId` | `path` | `string` | yes |
| `body` | `body` | `EphemerisRequestUpdateEphemeris` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EphemerisRequestUpdateEphemeris` | `ephemerisRequestUpdateEphemerisSchema` | `src/models/ephemeris-request-update-ephemeris.ts` |
| `EphemerisIdResponse` | `ephemerisIdResponseSchema` | `src/models/ephemeris-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


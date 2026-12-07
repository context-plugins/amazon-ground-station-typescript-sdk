<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ephemerides — operations

Accessor: `client.ephemerides` · Source: `src/resources/ephemerides.ts` · 1 operation · Request and error types: namespace `Ephemerides`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listEphemerides

- **Signature**: `listEphemerides(request?: Ephemerides.ListEphemeridesRequest, options?: RequestOptions): ApiPromise<ListEphemeridesResponse, Ephemerides.ListEphemeridesError>`
- **Wire**: `POST /ephemerides`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEphemeridesResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Ephemerides.ListEphemeridesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ephemerides.ListEphemeridesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `EphemeridesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EphemeridesRequest` | `ephemeridesRequestSchema` | `src/models/ephemerides-request.ts` |
| `ListEphemeridesResponse` | `listEphemeridesResponseSchema` | `src/models/list-ephemerides-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


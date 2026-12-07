<!-- Generated file — do not edit; regenerated with the SDK. -->

# Satellite — operations

Accessor: `client.satellite` · Source: `src/resources/satellite.ts` · 2 operations · Request and error types: namespace `Satellite`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSatellite

- **Signature**: `getSatellite(request: Satellite.GetSatelliteRequest, options?: RequestOptions): ApiPromise<GetSatelliteResponse, Satellite.GetSatelliteError>`
- **Wire**: `GET /satellite/{satelliteId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSatelliteResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Satellite.GetSatelliteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Satellite.GetSatelliteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `satelliteId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSatelliteResponse` | `getSatelliteResponseSchema` | `src/models/get-satellite-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listSatellites

- **Signature**: `listSatellites(request?: Satellite.ListSatellitesRequest, options?: RequestOptions): ApiPromise<ListSatellitesResponse, Satellite.ListSatellitesError>`
- **Wire**: `GET /satellite`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSatellitesResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Satellite.ListSatellitesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Satellite.ListSatellitesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSatellitesResponse` | `listSatellitesResponseSchema` | `src/models/list-satellites-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


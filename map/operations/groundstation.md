<!-- Generated file — do not edit; regenerated with the SDK. -->

# Groundstation — operations

Accessor: `client.groundstation` · Source: `src/resources/groundstation.ts` · 1 operation · Request and error types: namespace `Groundstation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listGroundStations

- **Signature**: `listGroundStations(request?: Groundstation.ListGroundStationsRequest, options?: RequestOptions): ApiPromise<ListGroundStationsResponse, Groundstation.ListGroundStationsError>`
- **Wire**: `GET /groundstation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGroundStationsResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Groundstation.ListGroundStationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groundstation.ListGroundStationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `satelliteId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGroundStationsResponse` | `listGroundStationsResponseSchema` | `src/models/list-ground-stations-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


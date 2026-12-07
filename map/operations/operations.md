<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 4 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataflowEndpointGroupV2

- **Signature**: `createDataflowEndpointGroupV2(request?: Operations.CreateDataflowEndpointGroupV2Request, options?: RequestOptions): ApiPromise<CreateDataflowEndpointGroupV2Response, Operations.CreateDataflowEndpointGroupV2Error>`
- **Wire**: `POST /dataflowEndpointGroupV2`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataflowEndpointGroupV2Response`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Operations.CreateDataflowEndpointGroupV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateDataflowEndpointGroupV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataflowEndpointGroupV2Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataflowEndpointGroupV2Request` | `dataflowEndpointGroupV2RequestSchema` | `src/models/dataflow-endpoint-group-v2-request.ts` |
| `CreateDataflowEndpointGroupV2Response` | `createDataflowEndpointGroupV2ResponseSchema` | `src/models/create-dataflow-endpoint-group-v2-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### getAgentTaskResponseUrl

- **Signature**: `getAgentTaskResponseUrl(request: Operations.GetAgentTaskResponseUrlRequest, options?: RequestOptions): ApiPromise<GetAgentTaskResponseUrlResponse, Operations.GetAgentTaskResponseUrlError>`
- **Wire**: `GET /agentResponseUrl/{agentId}/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentTaskResponseUrlResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Operations.GetAgentTaskResponseUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAgentTaskResponseUrlRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentTaskResponseUrlResponse` | `getAgentTaskResponseUrlResponseSchema` | `src/models/get-agent-task-response-url-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listAntennas

- **Signature**: `listAntennas(request: Operations.ListAntennasRequest, options?: RequestOptions): ApiPromise<ListAntennasResponse, Operations.ListAntennasError>`
- **Wire**: `GET /groundstation/{groundStationId}/antenna`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAntennasResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Operations.ListAntennasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAntennasRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groundStationId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAntennasResponse` | `listAntennasResponseSchema` | `src/models/list-antennas-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |

### listGroundStationReservations

- **Signature**: `listGroundStationReservations(request: Operations.ListGroundStationReservationsRequest, options?: RequestOptions): ApiPromise<ListGroundStationReservationsResponse, Operations.ListGroundStationReservationsError>`
- **Wire**: `GET /groundstation/{groundStationId}/reservation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGroundStationReservationsResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Operations.ListGroundStationReservationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListGroundStationReservationsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groundStationId` | `path` | `string` | yes |
| `startTime` | `query` | `string` | yes |
| `endTime` | `query` | `string` | yes |
| `reservationTypes` | `query` | `ReservationTypeListGroundStationReservations[]` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReservationTypeListGroundStationReservations` | `reservationTypeListGroundStationReservationsSchema` | `src/models/reservation-type-list-ground-station-reservations.ts` |
| `ListGroundStationReservationsResponse` | `listGroundStationReservationsResponseSchema` | `src/models/list-ground-station-reservations-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |


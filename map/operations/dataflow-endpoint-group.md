<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataflowEndpointGroup — operations

Accessor: `client.dataflowEndpointGroup` · Source: `src/resources/dataflow-endpoint-group.ts` · 4 operations · Request and error types: namespace `DataflowEndpointGroup`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataflowEndpointGroup

- **Signature**: `createDataflowEndpointGroup(request?: DataflowEndpointGroup.CreateDataflowEndpointGroupRequest, options?: RequestOptions): ApiPromise<DataflowEndpointGroupIdResponse, DataflowEndpointGroup.CreateDataflowEndpointGroupError>`
- **Wire**: `POST /dataflowEndpointGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DataflowEndpointGroupIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `DataflowEndpointGroup.CreateDataflowEndpointGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataflowEndpointGroup.CreateDataflowEndpointGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataflowEndpointGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataflowEndpointGroupRequest` | `dataflowEndpointGroupRequestSchema` | `src/models/dataflow-endpoint-group-request.ts` |
| `DataflowEndpointGroupIdResponse` | `dataflowEndpointGroupIdResponseSchema` | `src/models/dataflow-endpoint-group-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteDataflowEndpointGroup

- **Signature**: `deleteDataflowEndpointGroup(request: DataflowEndpointGroup.DeleteDataflowEndpointGroupRequest, options?: RequestOptions): ApiPromise<DataflowEndpointGroupIdResponse, DataflowEndpointGroup.DeleteDataflowEndpointGroupError>`
- **Wire**: `DELETE /dataflowEndpointGroup/{dataflowEndpointGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DataflowEndpointGroupIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `DataflowEndpointGroup.DeleteDataflowEndpointGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataflowEndpointGroup.DeleteDataflowEndpointGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `dataflowEndpointGroupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataflowEndpointGroupIdResponse` | `dataflowEndpointGroupIdResponseSchema` | `src/models/dataflow-endpoint-group-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getDataflowEndpointGroup

- **Signature**: `getDataflowEndpointGroup(request: DataflowEndpointGroup.GetDataflowEndpointGroupRequest, options?: RequestOptions): ApiPromise<GetDataflowEndpointGroupResponse, DataflowEndpointGroup.GetDataflowEndpointGroupError>`
- **Wire**: `GET /dataflowEndpointGroup/{dataflowEndpointGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataflowEndpointGroupResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `DataflowEndpointGroup.GetDataflowEndpointGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataflowEndpointGroup.GetDataflowEndpointGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `dataflowEndpointGroupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataflowEndpointGroupResponse` | `getDataflowEndpointGroupResponseSchema` | `src/models/get-dataflow-endpoint-group-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listDataflowEndpointGroups

- **Signature**: `listDataflowEndpointGroups(request?: DataflowEndpointGroup.ListDataflowEndpointGroupsRequest, options?: RequestOptions): ApiPromise<ListDataflowEndpointGroupsResponse, DataflowEndpointGroup.ListDataflowEndpointGroupsError>`
- **Wire**: `GET /dataflowEndpointGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataflowEndpointGroupsResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `DataflowEndpointGroup.ListDataflowEndpointGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataflowEndpointGroup.ListDataflowEndpointGroupsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataflowEndpointGroupsResponse` | `listDataflowEndpointGroupsResponseSchema` | `src/models/list-dataflow-endpoint-groups-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


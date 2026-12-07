<!-- Generated file — do not edit; regenerated with the SDK. -->

# Config — operations

Accessor: `client.config` · Source: `src/resources/config.ts` · 5 operations · Request and error types: namespace `Config`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConfig

- **Signature**: `createConfig(request?: Config.CreateConfigRequest, options?: RequestOptions): ApiPromise<ConfigIdResponse, Config.CreateConfigError>`
- **Wire**: `POST /config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfigIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Config.CreateConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceLimitExceededException"` [429] `ResourceLimitExceededException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.CreateConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigRequest` | `configRequestSchema` | `src/models/config-request.ts` |
| `ConfigIdResponse` | `configIdResponseSchema` | `src/models/config-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceLimitExceededException` | `resourceLimitExceededExceptionSchema` | `src/models/resource-limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteConfig

- **Signature**: `deleteConfig(request: Config.DeleteConfigRequest, options?: RequestOptions): ApiPromise<ConfigIdResponse, Config.DeleteConfigError>`
- **Wire**: `DELETE /config/{configType}/{configId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfigIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Config.DeleteConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.DeleteConfigRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configId` | `path` | `string` | yes |
| `configType` | `path` | `ConfigTypeVariantFzpmzj` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigTypeVariantFzpmzj` | `configTypeVariantFzpmzjSchema` | `src/models/config-type-variant-fzpmzj.ts` |
| `ConfigIdResponse` | `configIdResponseSchema` | `src/models/config-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getConfig

- **Signature**: `getConfig(request: Config.GetConfigRequest, options?: RequestOptions): ApiPromise<GetConfigResponse, Config.GetConfigError>`
- **Wire**: `GET /config/{configType}/{configId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfigResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Config.GetConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.GetConfigRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configId` | `path` | `string` | yes |
| `configType` | `path` | `ConfigTypeVariantFzpmzj` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigTypeVariantFzpmzj` | `configTypeVariantFzpmzjSchema` | `src/models/config-type-variant-fzpmzj.ts` |
| `GetConfigResponse` | `getConfigResponseSchema` | `src/models/get-config-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listConfigs

- **Signature**: `listConfigs(request?: Config.ListConfigsRequest, options?: RequestOptions): ApiPromise<ListConfigsResponse, Config.ListConfigsError>`
- **Wire**: `GET /config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConfigsResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Config.ListConfigsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.ListConfigsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConfigsResponse` | `listConfigsResponseSchema` | `src/models/list-configs-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateConfig

- **Signature**: `updateConfig(request: Config.UpdateConfigRequest, options?: RequestOptions): ApiPromise<ConfigIdResponse, Config.UpdateConfigError>`
- **Wire**: `PUT /config/{configType}/{configId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfigIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Config.UpdateConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.UpdateConfigRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configId` | `path` | `string` | yes |
| `configType` | `path` | `ConfigTypeVariantFzpmzj` | yes |
| `body` | `body` | `ConfigRequestUpdateConfig` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigTypeVariantFzpmzj` | `configTypeVariantFzpmzjSchema` | `src/models/config-type-variant-fzpmzj.ts` |
| `ConfigRequestUpdateConfig` | `configRequestUpdateConfigSchema` | `src/models/config-request-update-config.ts` |
| `ConfigIdResponse` | `configIdResponseSchema` | `src/models/config-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


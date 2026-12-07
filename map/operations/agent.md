<!-- Generated file — do not edit; regenerated with the SDK. -->

# Agent — operations

Accessor: `client.agent` · Source: `src/resources/agent.ts` · 3 operations · Request and error types: namespace `Agent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAgentConfiguration

- **Signature**: `getAgentConfiguration(request: Agent.GetAgentConfigurationRequest, options?: RequestOptions): ApiPromise<GetAgentConfigurationResponse, Agent.GetAgentConfigurationError>`
- **Wire**: `GET /agent/{agentId}/configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentConfigurationResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Agent.GetAgentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agent.GetAgentConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentConfigurationResponse` | `getAgentConfigurationResponseSchema` | `src/models/get-agent-configuration-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### registerAgent

- **Signature**: `registerAgent(request?: Agent.RegisterAgentRequest, options?: RequestOptions): ApiPromise<RegisterAgentResponse, Agent.RegisterAgentError>`
- **Wire**: `POST /agent`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterAgentResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Agent.RegisterAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agent.RegisterAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentRequest` | `agentRequestSchema` | `src/models/agent-request.ts` |
| `RegisterAgentResponse` | `registerAgentResponseSchema` | `src/models/register-agent-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateAgentStatus

- **Signature**: `updateAgentStatus(request: Agent.UpdateAgentStatusRequest, options?: RequestOptions): ApiPromise<UpdateAgentStatusResponse, Agent.UpdateAgentStatusError>`
- **Wire**: `PUT /agent/{agentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentStatusResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Agent.UpdateAgentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agent.UpdateAgentStatusRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `body` | `body` | `AgentRequestUpdateAgentStatus` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentRequestUpdateAgentStatus` | `agentRequestUpdateAgentStatusSchema` | `src/models/agent-request-update-agent-status.ts` |
| `UpdateAgentStatusResponse` | `updateAgentStatusResponseSchema` | `src/models/update-agent-status-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


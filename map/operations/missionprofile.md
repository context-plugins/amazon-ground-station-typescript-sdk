<!-- Generated file — do not edit; regenerated with the SDK. -->

# Missionprofile — operations

Accessor: `client.missionprofile` · Source: `src/resources/missionprofile.ts` · 5 operations · Request and error types: namespace `Missionprofile`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMissionProfile

- **Signature**: `createMissionProfile(request?: Missionprofile.CreateMissionProfileRequest, options?: RequestOptions): ApiPromise<MissionProfileIdResponse, Missionprofile.CreateMissionProfileError>`
- **Wire**: `POST /missionprofile`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MissionProfileIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Missionprofile.CreateMissionProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Missionprofile.CreateMissionProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MissionprofileRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MissionprofileRequest` | `missionprofileRequestSchema` | `src/models/missionprofile-request.ts` |
| `MissionProfileIdResponse` | `missionProfileIdResponseSchema` | `src/models/mission-profile-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteMissionProfile

- **Signature**: `deleteMissionProfile(request: Missionprofile.DeleteMissionProfileRequest, options?: RequestOptions): ApiPromise<MissionProfileIdResponse, Missionprofile.DeleteMissionProfileError>`
- **Wire**: `DELETE /missionprofile/{missionProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MissionProfileIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Missionprofile.DeleteMissionProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Missionprofile.DeleteMissionProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `missionProfileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MissionProfileIdResponse` | `missionProfileIdResponseSchema` | `src/models/mission-profile-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getMissionProfile

- **Signature**: `getMissionProfile(request: Missionprofile.GetMissionProfileRequest, options?: RequestOptions): ApiPromise<GetMissionProfileResponse, Missionprofile.GetMissionProfileError>`
- **Wire**: `GET /missionprofile/{missionProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMissionProfileResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Missionprofile.GetMissionProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Missionprofile.GetMissionProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `missionProfileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMissionProfileResponse` | `getMissionProfileResponseSchema` | `src/models/get-mission-profile-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listMissionProfiles

- **Signature**: `listMissionProfiles(request?: Missionprofile.ListMissionProfilesRequest, options?: RequestOptions): ApiPromise<ListMissionProfilesResponse, Missionprofile.ListMissionProfilesError>`
- **Wire**: `GET /missionprofile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMissionProfilesResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Missionprofile.ListMissionProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Missionprofile.ListMissionProfilesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMissionProfilesResponse` | `listMissionProfilesResponseSchema` | `src/models/list-mission-profiles-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateMissionProfile

- **Signature**: `updateMissionProfile(request: Missionprofile.UpdateMissionProfileRequest, options?: RequestOptions): ApiPromise<MissionProfileIdResponse, Missionprofile.UpdateMissionProfileError>`
- **Wire**: `PUT /missionprofile/{missionProfileId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MissionProfileIdResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `Missionprofile.UpdateMissionProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Missionprofile.UpdateMissionProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `missionProfileId` | `path` | `string` | yes |
| `body` | `body` | `MissionprofileRequestUpdateMissionProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MissionprofileRequestUpdateMissionProfile` | `missionprofileRequestUpdateMissionProfileSchema` | `src/models/missionprofile-request-update-mission-profile.ts` |
| `MissionProfileIdResponse` | `missionProfileIdResponseSchema` | `src/models/mission-profile-id-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


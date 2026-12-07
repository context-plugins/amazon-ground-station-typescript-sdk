<!-- Generated file — do not edit; regenerated with the SDK. -->

# MinuteUsage — operations

Accessor: `client.minuteUsage` · Source: `src/resources/minute-usage.ts` · 1 operation · Request and error types: namespace `MinuteUsage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ground-station`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMinuteUsage

- **Signature**: `getMinuteUsage(request?: MinuteUsage.GetMinuteUsageRequest, options?: RequestOptions): ApiPromise<GetMinuteUsageResponse, MinuteUsage.GetMinuteUsageError>`
- **Wire**: `POST /minute-usage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMinuteUsageResponse`
- **Error**: `AmazonGroundStationError` with `kind: "api"`, an instance of `MinuteUsage.GetMinuteUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dependencyException"` [531] `DependencyException` · `"invalidParameterException"` [431] `InvalidParameterException` · `"resourceNotFoundException"` [434] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MinuteUsage.GetMinuteUsageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MinuteUsageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MinuteUsageRequest` | `minuteUsageRequestSchema` | `src/models/minute-usage-request.ts` |
| `GetMinuteUsageResponse` | `getMinuteUsageResponseSchema` | `src/models/get-minute-usage-response.ts` |
| `DependencyException` | `dependencyExceptionSchema` | `src/models/dependency-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


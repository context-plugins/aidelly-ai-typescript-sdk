<!-- Generated file — do not edit; regenerated with the SDK. -->

# Repurpose — operations

Accessor: `client.repurpose` · Source: `src/resources/repurpose.ts` · 3 operations · Request and error types: namespace `Repurpose`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRepurposeJob

- **Signature**: `createRepurposeJob(request: Repurpose.CreateRepurposeJobRequestParams, options?: RequestOptions): ApiPromise<RepurposeJobEnvelope, Repurpose.CreateRepurposeJobError>`
- **Wire**: `POST /repurpose/jobs`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `RepurposeJobEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Repurpose.CreateRepurposeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [402] `ErrorEnvelope` · `"errorEnvelope4"` [403] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"errorEnvelope7"` [502] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repurpose.CreateRepurposeJobRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `CreateRepurposeJobRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateRepurposeJobRequest` | `createRepurposeJobRequestSchema` | `src/models/create-repurpose-job-request.ts` |
| `RepurposeJobEnvelope` | `repurposeJobEnvelopeSchema` | `src/models/repurpose-job-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getRepurposeJob

- **Signature**: `getRepurposeJob(request: Repurpose.GetRepurposeJobRequest, options?: RequestOptions): ApiPromise<RepurposeJobEnvelope, Repurpose.GetRepurposeJobError>`
- **Wire**: `GET /repurpose/jobs/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RepurposeJobEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Repurpose.GetRepurposeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repurpose.GetRepurposeJobRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RepurposeJobEnvelope` | `repurposeJobEnvelopeSchema` | `src/models/repurpose-job-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listRepurposeJobs

- **Signature**: `listRepurposeJobs(request?: Repurpose.ListRepurposeJobsRequest, options?: RequestOptions): ApiPromise<RepurposeJobListEnvelope, Repurpose.ListRepurposeJobsError>`
- **Wire**: `GET /repurpose/jobs`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RepurposeJobListEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Repurpose.ListRepurposeJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repurpose.ListRepurposeJobsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RepurposeJobListEnvelope` | `repurposeJobListEnvelopeSchema` | `src/models/repurpose-job-list-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


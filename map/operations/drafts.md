<!-- Generated file — do not edit; regenerated with the SDK. -->

# Drafts — operations

Accessor: `client.drafts` · Source: `src/resources/drafts.ts` · 5 operations · Request and error types: namespace `Drafts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDraft

- **Signature**: `createDraft(request: Drafts.CreateDraftRequest, options?: RequestOptions): ApiPromise<DraftEnvelope, Drafts.CreateDraftError>`
- **Wire**: `POST /drafts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `DraftEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Drafts.CreateDraftError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drafts.CreateDraftRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `DraftsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DraftsRequest` | `draftsRequestSchema` | `src/models/drafts-request.ts` |
| `DraftEnvelope` | `draftEnvelopeSchema` | `src/models/draft-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### deleteDraft

- **Signature**: `deleteDraft(request: Drafts.DeleteDraftRequest, options?: RequestOptions): ApiPromise<GenericDeleteResponse, Drafts.DeleteDraftError>`
- **Wire**: `DELETE /drafts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericDeleteResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Drafts.DeleteDraftError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drafts.DeleteDraftRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericDeleteResponse` | `genericDeleteResponseSchema` | `src/models/generic-delete-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getDraft

- **Signature**: `getDraft(request: Drafts.GetDraftRequest, options?: RequestOptions): ApiPromise<DraftEnvelope, Drafts.GetDraftError>`
- **Wire**: `GET /drafts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DraftEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Drafts.GetDraftError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drafts.GetDraftRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DraftEnvelope` | `draftEnvelopeSchema` | `src/models/draft-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listDrafts

- **Signature**: `listDrafts(request?: Drafts.ListDraftsRequest, options?: RequestOptions): ApiPromise<DraftListEnvelope, Drafts.ListDraftsError>`
- **Wire**: `GET /drafts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DraftListEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Drafts.ListDraftsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drafts.ListDraftsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `platform` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `25` |
| `offset` | `query` | — | `number` | no | `0` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DraftListEnvelope` | `draftListEnvelopeSchema` | `src/models/draft-list-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateDraft

- **Signature**: `updateDraft(request: Drafts.UpdateDraftRequest, options?: RequestOptions): ApiPromise<DraftEnvelope, Drafts.UpdateDraftError>`
- **Wire**: `PATCH /drafts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `DraftEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Drafts.UpdateDraftError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drafts.UpdateDraftRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `DraftsRequestUpdateDraft` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DraftsRequestUpdateDraft` | `draftsRequestUpdateDraftSchema` | `src/models/drafts-request-update-draft.ts` |
| `DraftEnvelope` | `draftEnvelopeSchema` | `src/models/draft-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


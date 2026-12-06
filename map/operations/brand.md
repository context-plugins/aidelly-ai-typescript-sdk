<!-- Generated file — do not edit; regenerated with the SDK. -->

# Brand — operations

Accessor: `client.brand` · Source: `src/resources/brand.ts` · 16 operations · Request and error types: namespace `Brand`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addBrainDocument

- **Signature**: `addBrainDocument(request: Brand.AddBrainDocumentRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.AddBrainDocumentError>`
- **Wire**: `POST /brain/documents`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.AddBrainDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"error409"` [409] no body · `"error413"` [413] no body · `"error415"` [415] no body · `"error422"` [422] no body · `"error429"` [429] no body · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.AddBrainDocumentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `BrainDocumentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrainDocumentsRequest` | `brainDocumentsRequestSchema` | `src/models/brain-documents-request.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### addBrainEntry

- **Signature**: `addBrainEntry(request: Brand.AddBrainEntryRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.AddBrainEntryError>`
- **Wire**: `POST /brain/entries`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.AddBrainEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"error409"` [409] no body · `"error422"` [422] no body · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.AddBrainEntryRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `BrainEntriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrainEntriesRequest` | `brainEntriesRequestSchema` | `src/models/brain-entries-request.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### archiveBrainEntry

- **Signature**: `archiveBrainEntry(request: Brand.ArchiveBrainEntryRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.ArchiveBrainEntryError>`
- **Wire**: `POST /brain/entries/{id}/archive`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.ArchiveBrainEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"error409"` [409] no body · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.ArchiveBrainEntryRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `BrainEntriesArchiveRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrainEntriesArchiveRequest` | `brainEntriesArchiveRequestSchema` | `src/models/brain-entries-archive-request.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### completeBrainDocumentUpload

- **Signature**: `completeBrainDocumentUpload(request: Brand.CompleteBrainDocumentUploadRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.CompleteBrainDocumentUploadError>`
- **Wire**: `POST /brain/documents/{upload_id}/complete`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.CompleteBrainDocumentUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"error404"` [404] no body · `"error409"` [409] no body · `"error410"` [410] no body · `"error413"` [413] no body · `"error429"` [429] no body · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.CompleteBrainDocumentUploadRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `uploadId` | `path` | `upload_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `BrainDocumentsCompleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrainDocumentsCompleteRequest` | `brainDocumentsCompleteRequestSchema` | `src/models/brain-documents-complete-request.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### createBrainDocumentUploadUrl

- **Signature**: `createBrainDocumentUploadUrl(request: Brand.CreateBrainDocumentUploadUrlRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.CreateBrainDocumentUploadUrlError>`
- **Wire**: `POST /brain/documents/upload-url`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.CreateBrainDocumentUploadUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"error409"` [409] no body · `"error413"` [413] no body · `"error429"` [429] no body · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.CreateBrainDocumentUploadUrlRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `BrainDocumentsUploadUrlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrainDocumentsUploadUrlRequest` | `brainDocumentsUploadUrlRequestSchema` | `src/models/brain-documents-upload-url-request.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### deleteBrainDocument

- **Signature**: `deleteBrainDocument(request: Brand.DeleteBrainDocumentRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.DeleteBrainDocumentError>`
- **Wire**: `DELETE /brain/documents/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.DeleteBrainDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"error409"` [409] no body · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.DeleteBrainDocumentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getBrainContext

- **Signature**: `getBrainContext(request?: Brand.GetBrainContextRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.GetBrainContextError>`
- **Wire**: `GET /brain/context`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.GetBrainContextError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.GetBrainContextRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `topic` | `query` | — | `string` | no | — |
| `platform` | `query` | — | `string` | no | — |
| `purpose` | `query` | — | `Purpose` | no | `Purpose.Mcp` |
| `tokenBudget` | `query` | `token_budget` | `number` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Purpose` | `purposeSchema` | `src/models/purpose.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getBrainDocument

- **Signature**: `getBrainDocument(request: Brand.GetBrainDocumentRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.GetBrainDocumentError>`
- **Wire**: `GET /brain/documents/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.GetBrainDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.GetBrainDocumentRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `offset` | `query` | — | `number` | no | `0` |
| `maxChars` | `query` | `max_chars` | `number` | no | `8000` |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getBrainEntry

- **Signature**: `getBrainEntry(request: Brand.GetBrainEntryRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.GetBrainEntryError>`
- **Wire**: `GET /brain/entries/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.GetBrainEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.GetBrainEntryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getBrandProfile

- **Signature**: `getBrandProfile(request?: Brand.GetBrandProfileRequest, options?: RequestOptions): ApiPromise<BrandProfileResponseWithSuccess, Brand.GetBrandProfileError>`
- **Wire**: `GET /brand/profile`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BrandProfileResponseWithSuccess`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.GetBrandProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.GetBrandProfileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrandProfileResponseWithSuccess` | `brandProfileResponseWithSuccessSchema` | `src/models/brand-profile-response-with-success.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getBrandSettingsContext

- **Signature**: `getBrandSettingsContext(options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.GetBrandSettingsContextError>`
- **Wire**: `GET /brand/settings-context`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.GetBrandSettingsContextError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listBrainDocuments

- **Signature**: `listBrainDocuments(request?: Brand.ListBrainDocumentsRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.ListBrainDocumentsError>`
- **Wire**: `GET /brain/documents`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.ListBrainDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.ListBrainDocumentsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `documentType` | `query` | `document_type` | `DocumentType` | no |
| `status` | `query` | — | `StatusListBrainDocuments` | no |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DocumentType` | `documentTypeSchema` | `src/models/document-type.ts` |
| `StatusListBrainDocuments` | `statusListBrainDocumentsSchema` | `src/models/status-list-brain-documents.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listBrainEntries

- **Signature**: `listBrainEntries(request?: Brand.ListBrainEntriesRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.ListBrainEntriesError>`
- **Wire**: `GET /brain/entries`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.ListBrainEntriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.ListBrainEntriesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `scope` | `query` | — | `ScopeListBrainEntries` | no | `ScopeListBrainEntries.Workspace` |
| `status` | `query` | — | `Status` | no | `Status.Active` |
| `types` | `query` | — | `string` | no | — |
| `q` | `query` | — | `string` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `20` |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScopeListBrainEntries` | `scopeListBrainEntriesSchema` | `src/models/scope-list-brain-entries.ts` |
| `Status` | `statusSchema` | `src/models/status.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### searchBrain

- **Signature**: `searchBrain(request?: Brand.SearchBrainRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.SearchBrainError>`
- **Wire**: `GET /brain/search`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.SearchBrainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.SearchBrainRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `q` | `query` | — | `string` | no | — |
| `scope` | `query` | — | `Scope` | no | `Scope.All` |
| `types` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `20` |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Scope` | `scopeSchema` | `src/models/scope.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateBrainEntry

- **Signature**: `updateBrainEntry(request: Brand.UpdateBrainEntryRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Brand.UpdateBrainEntryError>`
- **Wire**: `PATCH /brain/entries/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.UpdateBrainEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"error409"` [409] no body · `"error422"` [422] no body · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.UpdateBrainEntryRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `BrainEntriesRequestUpdateBrainEntry` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrainEntriesRequestUpdateBrainEntry` | `brainEntriesRequestUpdateBrainEntrySchema` | `src/models/brain-entries-request-update-brain-entry.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateBrandProfile

- **Signature**: `updateBrandProfile(request: Brand.UpdateBrandProfileRequest, options?: RequestOptions): ApiPromise<BrandProfileResponseWithSuccess, Brand.UpdateBrandProfileError>`
- **Wire**: `PUT /brand/profile`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `BrandProfileResponseWithSuccess`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Brand.UpdateBrandProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Brand.UpdateBrandProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `BrandProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrandProfileRequest` | `brandProfileRequestSchema` | `src/models/brand-profile-request.ts` |
| `BrandProfileResponseWithSuccess` | `brandProfileResponseWithSuccessSchema` | `src/models/brand-profile-response-with-success.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


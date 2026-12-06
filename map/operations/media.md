<!-- Generated file — do not edit; regenerated with the SDK. -->

# Media — operations

Accessor: `client.media` · Source: `src/resources/media.ts` · 2 operations · Request and error types: namespace `Media`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMediaUploadUrl

- **Signature**: `createMediaUploadUrl(request: Media.CreateMediaUploadUrlRequest, options?: RequestOptions): ApiPromise<MediaUploadEnvelope, Media.CreateMediaUploadUrlError>`
- **Wire**: `POST /media/upload-url`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `MediaUploadEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Media.CreateMediaUploadUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.CreateMediaUploadUrlRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |
| `body` | `body` | — | `MediaUploadUrlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MediaUploadUrlRequest` | `mediaUploadUrlRequestSchema` | `src/models/media-upload-url-request.ts` |
| `MediaUploadEnvelope` | `mediaUploadEnvelopeSchema` | `src/models/media-upload-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### uploadMedia

- **Signature**: `uploadMedia(request: Media.UploadMediaRequest, options?: RequestOptions): ApiPromise<MediaDirectUploadEnvelope, Media.UploadMediaError>`
- **Wire**: `POST /media/upload`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `MediaDirectUploadEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Media.UploadMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.UploadMediaRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |
| `body` | `body` | — | `MediaDirectUploadRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MediaDirectUploadRequest` | `mediaDirectUploadRequestSchema` | `src/models/media-direct-upload-request.ts` |
| `MediaDirectUploadEnvelope` | `mediaDirectUploadEnvelopeSchema` | `src/models/media-direct-upload-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


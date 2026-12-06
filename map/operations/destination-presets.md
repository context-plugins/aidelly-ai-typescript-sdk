<!-- Generated file — do not edit; regenerated with the SDK. -->

# DestinationPresets — operations

Accessor: `client.destinationPresets` · Source: `src/resources/destination-presets.ts` · 3 operations · Request and error types: namespace `DestinationPresets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDestinationPreset

- **Signature**: `createDestinationPreset(request: DestinationPresets.CreateDestinationPresetRequest, options?: RequestOptions): ApiPromise<DestinationPresetsResponseCreateDestinationPreset, DestinationPresets.CreateDestinationPresetError>`
- **Wire**: `POST /destination-presets`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `DestinationPresetsResponseCreateDestinationPreset`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `DestinationPresets.CreateDestinationPresetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [422] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationPresets.CreateDestinationPresetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `DestinationPresetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationPresetsRequest` | `destinationPresetsRequestSchema` | `src/models/destination-presets-request.ts` |
| `DestinationPresetsResponseCreateDestinationPreset` | `destinationPresetsResponseCreateDestinationPresetSchema` | `src/models/destination-presets-response-create-destination-preset.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listDestinationPresets

- **Signature**: `listDestinationPresets(request?: DestinationPresets.ListDestinationPresetsRequest, options?: RequestOptions): ApiPromise<DestinationPresetsResponse, DestinationPresets.ListDestinationPresetsError>`
- **Wire**: `GET /destination-presets`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DestinationPresetsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `DestinationPresets.ListDestinationPresetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationPresets.ListDestinationPresetsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `offset` | `query` | — | `number` | no | `0` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationPresetsResponse` | `destinationPresetsResponseSchema` | `src/models/destination-presets-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### previewDestinationPreset

- **Signature**: `previewDestinationPreset(request: DestinationPresets.PreviewDestinationPresetRequest, options?: RequestOptions): ApiPromise<DestinationPresetsPreviewResponse, DestinationPresets.PreviewDestinationPresetError>`
- **Wire**: `POST /destination-presets/{id}/preview`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `DestinationPresetsPreviewResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `DestinationPresets.PreviewDestinationPresetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationPresets.PreviewDestinationPresetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `DestinationPresetsPreviewRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationPresetsPreviewRequest` | `destinationPresetsPreviewRequestSchema` | `src/models/destination-presets-preview-request.ts` |
| `DestinationPresetsPreviewResponse` | `destinationPresetsPreviewResponseSchema` | `src/models/destination-presets-preview-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


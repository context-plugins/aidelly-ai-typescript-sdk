<!-- Generated file — do not edit; regenerated with the SDK. -->

# WhiteLabel — operations

Accessor: `client.whiteLabel` · Source: `src/resources/white-label.ts` · 2 operations · Request and error types: namespace `WhiteLabel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getWhiteLabelConfig

- **Signature**: `getWhiteLabelConfig(options?: RequestOptions): ApiPromise<WhiteLabelConfigEnvelope, WhiteLabel.GetWhiteLabelConfigError>`
- **Wire**: `GET /white-label`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WhiteLabelConfigEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `WhiteLabel.GetWhiteLabelConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [404] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `WhiteLabelConfigEnvelope` | `whiteLabelConfigEnvelopeSchema` | `src/models/white-label-config-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateWhiteLabelConfig

- **Signature**: `updateWhiteLabelConfig(request: WhiteLabel.UpdateWhiteLabelConfigRequest, options?: RequestOptions): ApiPromise<WhiteLabelConfigEnvelope, WhiteLabel.UpdateWhiteLabelConfigError>`
- **Wire**: `PATCH /white-label`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WhiteLabelConfigEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `WhiteLabel.UpdateWhiteLabelConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WhiteLabel.UpdateWhiteLabelConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `WhiteLabelRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WhiteLabelRequest` | `whiteLabelRequestSchema` | `src/models/white-label-request.ts` |
| `WhiteLabelConfigEnvelope` | `whiteLabelConfigEnvelopeSchema` | `src/models/white-label-config-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


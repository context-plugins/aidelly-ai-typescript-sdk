<!-- Generated file — do not edit; regenerated with the SDK. -->

# Automations — operations

Accessor: `client.automations` · Source: `src/resources/automations.ts` · 6 operations · Request and error types: namespace `Automations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContentAutomation

- **Signature**: `createContentAutomation(request: Automations.CreateContentAutomationRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Automations.CreateContentAutomationError>`
- **Wire**: `POST /content-automations`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Automations.CreateContentAutomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.CreateContentAutomationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### deleteContentAutomation

- **Signature**: `deleteContentAutomation(request: Automations.DeleteContentAutomationRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Automations.DeleteContentAutomationError>`
- **Wire**: `DELETE /content-automations/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Automations.DeleteContentAutomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [404] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.DeleteContentAutomationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getContentAutomation

- **Signature**: `getContentAutomation(request: Automations.GetContentAutomationRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Automations.GetContentAutomationError>`
- **Wire**: `GET /content-automations/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Automations.GetContentAutomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [404] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.GetContentAutomationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listContentAutomations

- **Signature**: `listContentAutomations(request?: Automations.ListContentAutomationsRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Automations.ListContentAutomationsError>`
- **Wire**: `GET /content-automations`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Automations.ListContentAutomationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.ListContentAutomationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### triggerContentAutomation

- **Signature**: `triggerContentAutomation(request: Automations.TriggerContentAutomationRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Automations.TriggerContentAutomationError>`
- **Wire**: `POST /content-automations/{id}/trigger`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Automations.TriggerContentAutomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.TriggerContentAutomationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateContentAutomation

- **Signature**: `updateContentAutomation(request: Automations.UpdateContentAutomationRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Automations.UpdateContentAutomationError>`
- **Wire**: `PUT /content-automations/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Automations.UpdateContentAutomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.UpdateContentAutomationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# Webhooks — operations

Accessor: `client.webhooks` · Source: `src/resources/webhooks.ts` · 4 operations · Request and error types: namespace `Webhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWebhook

- **Signature**: `createWebhook(request: Webhooks.CreateWebhookRequestParams, options?: RequestOptions): ApiPromise<WebhookEnvelope, Webhooks.CreateWebhookError>`
- **Wire**: `POST /webhooks`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WebhookEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Webhooks.CreateWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.CreateWebhookRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |
| `body` | `body` | — | `CreateWebhookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateWebhookRequest` | `createWebhookRequestSchema` | `src/models/create-webhook-request.ts` |
| `WebhookEnvelope` | `webhookEnvelopeSchema` | `src/models/webhook-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### deleteWebhook

- **Signature**: `deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Webhooks.DeleteWebhookError>`
- **Wire**: `DELETE /webhooks/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Webhooks.DeleteWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [404] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.DeleteWebhookRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listWebhookDeliveries

- **Signature**: `listWebhookDeliveries(request: Webhooks.ListWebhookDeliveriesRequest, options?: RequestOptions): ApiPromise<WebhooksDeliveriesResponse, Webhooks.ListWebhookDeliveriesError>`
- **Wire**: `GET /webhooks/{id}/deliveries`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhooksDeliveriesResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Webhooks.ListWebhookDeliveriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [404] `ErrorEnvelope` · `"errorEnvelope2"` [429] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ListWebhookDeliveriesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `status` | `query` | — | `StatusAidellyPublicWebhooksApi` | no | — |
| `limit` | `query` | — | `number` | no | `25` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusAidellyPublicWebhooksApi` | `statusAidellyPublicWebhooksApiSchema` | `src/models/status-aidelly-public-webhooks-api.ts` |
| `WebhooksDeliveriesResponse` | `webhooksDeliveriesResponseSchema` | `src/models/webhooks-deliveries-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listWebhooks

- **Signature**: `listWebhooks(request?: Webhooks.ListWebhooksRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Webhooks.ListWebhooksError>`
- **Wire**: `GET /webhooks`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Webhooks.ListWebhooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ListWebhooksRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


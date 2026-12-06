<!-- Generated file — do not edit; regenerated with the SDK. -->

# Queues — operations

Accessor: `client.queues` · Source: `src/resources/queues.ts` · 3 operations · Request and error types: namespace `Queues`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addQueueItems

- **Signature**: `addQueueItems(request: Queues.AddQueueItemsRequest, options?: RequestOptions): ApiPromise<QueuesItemsResponse, Queues.AddQueueItemsError>`
- **Wire**: `POST /queues/{id}/items`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `QueuesItemsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Queues.AddQueueItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queues.AddQueueItemsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `QueuesItemsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesItemsRequest` | `queuesItemsRequestSchema` | `src/models/queues-items-request.ts` |
| `QueuesItemsResponse` | `queuesItemsResponseSchema` | `src/models/queues-items-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### createQueue

- **Signature**: `createQueue(request: Queues.CreateQueueRequest, options?: RequestOptions): ApiPromise<QueuesResponseCreateQueue, Queues.CreateQueueError>`
- **Wire**: `POST /queues`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `QueuesResponseCreateQueue`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Queues.CreateQueueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [422] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queues.CreateQueueRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `QueuesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesRequest` | `queuesRequestSchema` | `src/models/queues-request.ts` |
| `QueuesResponseCreateQueue` | `queuesResponseCreateQueueSchema` | `src/models/queues-response-create-queue.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listQueues

- **Signature**: `listQueues(request?: Queues.ListQueuesRequest, options?: RequestOptions): ApiPromise<QueuesResponse, Queues.ListQueuesError>`
- **Wire**: `GET /queues`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `QueuesResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Queues.ListQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queues.ListQueuesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `offset` | `query` | — | `number` | no | `0` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesResponse` | `queuesResponseSchema` | `src/models/queues-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ecommerce — operations

Accessor: `client.ecommerce` · Source: `src/resources/ecommerce.ts` · 6 operations · Request and error types: namespace `Ecommerce`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### connectEcommerceStore

- **Signature**: `connectEcommerceStore(request: Ecommerce.ConnectEcommerceStoreRequestParams, options?: RequestOptions): ApiPromise<EcommerceStoresResponseWithDataAsEcommerceStore, Ecommerce.ConnectEcommerceStoreError>`
- **Wire**: `POST /ecommerce/stores`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `EcommerceStoresResponseWithDataAsEcommerceStore`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Ecommerce.ConnectEcommerceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.ConnectEcommerceStoreRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `ConnectEcommerceStoreRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectEcommerceStoreRequest` | `connectEcommerceStoreRequestSchema` | `src/models/connect-ecommerce-store-request.ts` |
| `EcommerceStoresResponseWithDataAsEcommerceStore` | `ecommerceStoresResponseWithDataAsEcommerceStoreSchema` | `src/models/ecommerce-stores-response-with-data-as-ecommerce-store.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### disconnectEcommerceStore

- **Signature**: `disconnectEcommerceStore(request: Ecommerce.DisconnectEcommerceStoreRequest, options?: RequestOptions): ApiPromise<EcommerceStoresResponseDisconnectEcommerceStore, Ecommerce.DisconnectEcommerceStoreError>`
- **Wire**: `DELETE /ecommerce/stores/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcommerceStoresResponseDisconnectEcommerceStore`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Ecommerce.DisconnectEcommerceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [404] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.DisconnectEcommerceStoreRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcommerceStoresResponseDisconnectEcommerceStore` | `ecommerceStoresResponseDisconnectEcommerceStoreSchema` | `src/models/ecommerce-stores-response-disconnect-ecommerce-store.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getEcommerceStore

- **Signature**: `getEcommerceStore(request: Ecommerce.GetEcommerceStoreRequest, options?: RequestOptions): ApiPromise<EcommerceStoresResponseWithDataAsEcommerceStore, Ecommerce.GetEcommerceStoreError>`
- **Wire**: `GET /ecommerce/stores/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcommerceStoresResponseWithDataAsEcommerceStore`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Ecommerce.GetEcommerceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [404] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.GetEcommerceStoreRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcommerceStoresResponseWithDataAsEcommerceStore` | `ecommerceStoresResponseWithDataAsEcommerceStoreSchema` | `src/models/ecommerce-stores-response-with-data-as-ecommerce-store.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listEcommerceProducts

- **Signature**: `listEcommerceProducts(request?: Ecommerce.ListEcommerceProductsRequest, options?: RequestOptions): ApiPromise<EcommerceProductsResponse, ApiError>`
- **Wire**: `GET /ecommerce/products`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcommerceProductsResponse`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.ListEcommerceProductsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `storeId` | `query` | `store_id` | `string` | no | — |
| `q` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcommerceProductsResponse` | `ecommerceProductsResponseSchema` | `src/models/ecommerce-products-response.ts` |

### listEcommerceStores

- **Signature**: `listEcommerceStores(request?: Ecommerce.ListEcommerceStoresRequest, options?: RequestOptions): ApiPromise<EcommerceStoresResponse, Ecommerce.ListEcommerceStoresError>`
- **Wire**: `GET /ecommerce/stores`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcommerceStoresResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Ecommerce.ListEcommerceStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [429] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.ListEcommerceStoresRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcommerceStoresResponse` | `ecommerceStoresResponseSchema` | `src/models/ecommerce-stores-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### syncEcommerceStore

- **Signature**: `syncEcommerceStore(request: Ecommerce.SyncEcommerceStoreRequest, options?: RequestOptions): ApiPromise<EcommerceStoresSyncResponse, ApiError>`
- **Wire**: `POST /ecommerce/stores/{id}/sync`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcommerceStoresSyncResponse`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.SyncEcommerceStoreRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcommerceStoresSyncResponse` | `ecommerceStoresSyncResponseSchema` | `src/models/ecommerce-stores-sync-response.ts` |


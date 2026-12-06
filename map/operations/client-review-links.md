<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClientReviewLinks — operations

Accessor: `client.clientReviewLinks` · Source: `src/resources/client-review-links.ts` · 3 operations · Request and error types: namespace `ClientReviewLinks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createClientReviewLink

- **Signature**: `createClientReviewLink(request: ClientReviewLinks.CreateClientReviewLinkRequest, options?: RequestOptions): ApiPromise<ClientReviewLinksResponseCreateClientReviewLink, ClientReviewLinks.CreateClientReviewLinkError>`
- **Wire**: `POST /client-review-links`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ClientReviewLinksResponseCreateClientReviewLink`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ClientReviewLinks.CreateClientReviewLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientReviewLinks.CreateClientReviewLinkRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `ClientReviewLinksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientReviewLinksRequest` | `clientReviewLinksRequestSchema` | `src/models/client-review-links-request.ts` |
| `ClientReviewLinksResponseCreateClientReviewLink` | `clientReviewLinksResponseCreateClientReviewLinkSchema` | `src/models/client-review-links-response-create-client-review-link.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listClientReviewLinks

- **Signature**: `listClientReviewLinks(request?: ClientReviewLinks.ListClientReviewLinksRequest, options?: RequestOptions): ApiPromise<ClientReviewLinksResponse, ClientReviewLinks.ListClientReviewLinksError>`
- **Wire**: `GET /client-review-links`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClientReviewLinksResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ClientReviewLinks.ListClientReviewLinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientReviewLinks.ListClientReviewLinksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientReviewLinksResponse` | `clientReviewLinksResponseSchema` | `src/models/client-review-links-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### revokeClientReviewLink

- **Signature**: `revokeClientReviewLink(request: ClientReviewLinks.RevokeClientReviewLinkRequest, options?: RequestOptions): ApiPromise<ClientReviewLinksResponseRevokeClientReviewLink, ClientReviewLinks.RevokeClientReviewLinkError>`
- **Wire**: `DELETE /client-review-links/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClientReviewLinksResponseRevokeClientReviewLink`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ClientReviewLinks.RevokeClientReviewLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientReviewLinks.RevokeClientReviewLinkRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientReviewLinksResponseRevokeClientReviewLink` | `clientReviewLinksResponseRevokeClientReviewLinkSchema` | `src/models/client-review-links-response-revoke-client-review-link.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


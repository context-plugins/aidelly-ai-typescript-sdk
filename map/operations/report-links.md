<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReportLinks — operations

Accessor: `client.reportLinks` · Source: `src/resources/report-links.ts` · 3 operations · Request and error types: namespace `ReportLinks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReportLink

- **Signature**: `createReportLink(request: ReportLinks.CreateReportLinkRequest, options?: RequestOptions): ApiPromise<ReportLinksResponseCreateReportLink, ReportLinks.CreateReportLinkError>`
- **Wire**: `POST /report-links`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ReportLinksResponseCreateReportLink`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ReportLinks.CreateReportLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReportLinks.CreateReportLinkRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `ReportLinksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportLinksRequest` | `reportLinksRequestSchema` | `src/models/report-links-request.ts` |
| `ReportLinksResponseCreateReportLink` | `reportLinksResponseCreateReportLinkSchema` | `src/models/report-links-response-create-report-link.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listReportLinks

- **Signature**: `listReportLinks(request?: ReportLinks.ListReportLinksRequest, options?: RequestOptions): ApiPromise<ReportLinksResponse, ReportLinks.ListReportLinksError>`
- **Wire**: `GET /report-links`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportLinksResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ReportLinks.ListReportLinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReportLinks.ListReportLinksRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `mode` | `query` | — | `ModeAidellyPublicReportLinksApi` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModeAidellyPublicReportLinksApi` | `modeAidellyPublicReportLinksApiSchema` | `src/models/mode-aidelly-public-report-links-api.ts` |
| `ReportLinksResponse` | `reportLinksResponseSchema` | `src/models/report-links-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### revokeReportLink

- **Signature**: `revokeReportLink(request: ReportLinks.RevokeReportLinkRequest, options?: RequestOptions): ApiPromise<ReportLinksResponseRevokeReportLink, ReportLinks.RevokeReportLinkError>`
- **Wire**: `DELETE /report-links/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportLinksResponseRevokeReportLink`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ReportLinks.RevokeReportLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReportLinks.RevokeReportLinkRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportLinksResponseRevokeReportLink` | `reportLinksResponseRevokeReportLinkSchema` | `src/models/report-links-response-revoke-report-link.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


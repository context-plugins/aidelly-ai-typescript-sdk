<!-- Generated file — do not edit; regenerated with the SDK. -->

# Competitors — operations

Accessor: `client.competitors` · Source: `src/resources/competitors.ts` · 2 operations · Request and error types: namespace `Competitors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addCompetitor

- **Signature**: `addCompetitor(request: Competitors.AddCompetitorRequest, options?: RequestOptions): ApiPromise<GenericResponse, Competitors.AddCompetitorError>`
- **Wire**: `POST /competitors`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `GenericResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Competitors.AddCompetitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Competitors.AddCompetitorRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `CompetitorsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompetitorsRequest` | `competitorsRequestSchema` | `src/models/competitors-request.ts` |
| `GenericResponse` | `genericResponseSchema` | `src/models/generic-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listCompetitors

- **Signature**: `listCompetitors(request?: Competitors.ListCompetitorsRequest, options?: RequestOptions): ApiPromise<GenericListResponse, Competitors.ListCompetitorsError>`
- **Wire**: `GET /competitors`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericListResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Competitors.ListCompetitorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Competitors.ListCompetitorsRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `includeArchived` | `query` | `include_archived` | `boolean` | no | `false` |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericListResponse` | `genericListResponseSchema` | `src/models/generic-list-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


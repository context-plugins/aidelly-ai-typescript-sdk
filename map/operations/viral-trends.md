<!-- Generated file — do not edit; regenerated with the SDK. -->

# ViralTrends — operations

Accessor: `client.viralTrends` · Source: `src/resources/viral-trends.ts` · 1 operation · Request and error types: namespace `ViralTrends`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listViralTrends

- **Signature**: `listViralTrends(request?: ViralTrends.ListViralTrendsRequest, options?: RequestOptions): ApiPromise<GenericListResponse, ViralTrends.ListViralTrendsError>`
- **Wire**: `GET /viral-trends`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericListResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ViralTrends.ListViralTrendsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ViralTrends.ListViralTrendsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `status` | `query` | — | `StatusAidellyPublicViralTrendsApi` | no | — |
| `limit` | `query` | — | `number` | no | `60` |
| `offset` | `query` | — | `number` | no | `0` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusAidellyPublicViralTrendsApi` | `statusAidellyPublicViralTrendsApiSchema` | `src/models/status-aidelly-public-viral-trends-api.ts` |
| `GenericListResponse` | `genericListResponseSchema` | `src/models/generic-list-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


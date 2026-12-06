<!-- Generated file — do not edit; regenerated with the SDK. -->

# Bio — operations

Accessor: `client.bio` · Source: `src/resources/bio.ts` · 1 operation · Request and error types: namespace `Bio`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBioPage

- **Signature**: `getBioPage(request?: Bio.GetBioPageRequest, options?: RequestOptions): ApiPromise<GenericResponse, Bio.GetBioPageError>`
- **Wire**: `GET /bio`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Bio.GetBioPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bio.GetBioPageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericResponse` | `genericResponseSchema` | `src/models/generic-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


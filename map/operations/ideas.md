<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ideas — operations

Accessor: `client.ideas` · Source: `src/resources/ideas.ts` · 2 operations · Request and error types: namespace `Ideas`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIdea

- **Signature**: `createIdea(request: Ideas.CreateIdeaRequestParams, options?: RequestOptions): ApiPromise<IdeaEnvelope, Ideas.CreateIdeaError>`
- **Wire**: `POST /ideas`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `IdeaEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Ideas.CreateIdeaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ideas.CreateIdeaRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `CreateIdeaRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateIdeaRequest` | `createIdeaRequestSchema` | `src/models/create-idea-request.ts` |
| `IdeaEnvelope` | `ideaEnvelopeSchema` | `src/models/idea-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listIdeas

- **Signature**: `listIdeas(request?: Ideas.ListIdeasRequest, options?: RequestOptions): ApiPromise<IdeaListEnvelope, Ideas.ListIdeasError>`
- **Wire**: `GET /ideas`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `IdeaListEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Ideas.ListIdeasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ideas.ListIdeasRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `includeArchived` | `query` | `include_archived` | `boolean` | no | `false` |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdeaListEnvelope` | `ideaListEnvelopeSchema` | `src/models/idea-list-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


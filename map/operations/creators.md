<!-- Generated file — do not edit; regenerated with the SDK. -->

# Creators — operations

Accessor: `client.creators` · Source: `src/resources/creators.ts` · 2 operations · Request and error types: namespace `Creators`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addCreator

- **Signature**: `addCreator(request: Creators.AddCreatorRequest, options?: RequestOptions): ApiPromise<GenericResponse, Creators.AddCreatorError>`
- **Wire**: `POST /creators`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `GenericResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Creators.AddCreatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Creators.AddCreatorRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `CreatorsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatorsRequest` | `creatorsRequestSchema` | `src/models/creators-request.ts` |
| `GenericResponse` | `genericResponseSchema` | `src/models/generic-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listCreators

- **Signature**: `listCreators(request?: Creators.ListCreatorsRequest, options?: RequestOptions): ApiPromise<GenericListResponse, Creators.ListCreatorsError>`
- **Wire**: `GET /creators`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericListResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Creators.ListCreatorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Creators.ListCreatorsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `includeArchived` | `query` | `include_archived` | `boolean` | no | `false` |
| `platform` | `query` | — | `PlatformAidellyPublicCreatorsApi` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PlatformAidellyPublicCreatorsApi` | `platformAidellyPublicCreatorsApiSchema` | `src/models/platform-aidelly-public-creators-api.ts` |
| `GenericListResponse` | `genericListResponseSchema` | `src/models/generic-list-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


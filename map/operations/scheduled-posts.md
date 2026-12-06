<!-- Generated file — do not edit; regenerated with the SDK. -->

# ScheduledPosts — operations

Accessor: `client.scheduledPosts` · Source: `src/resources/scheduled-posts.ts` · 5 operations · Request and error types: namespace `ScheduledPosts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelScheduledPost

- **Signature**: `cancelScheduledPost(request: ScheduledPosts.CancelScheduledPostRequest, options?: RequestOptions): ApiPromise<ScheduledPostsResponseCancelScheduledPost, ScheduledPosts.CancelScheduledPostError>`
- **Wire**: `DELETE /scheduled-posts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScheduledPostsResponseCancelScheduledPost`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ScheduledPosts.CancelScheduledPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [404] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledPosts.CancelScheduledPostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScheduledPostsResponseCancelScheduledPost` | `scheduledPostsResponseCancelScheduledPostSchema` | `src/models/scheduled-posts-response-cancel-scheduled-post.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### createScheduledPost

- **Signature**: `createScheduledPost(request: ScheduledPosts.CreateScheduledPostRequestParams, options?: RequestOptions): ApiPromise<ScheduledPostsResponse, ScheduledPosts.CreateScheduledPostError>`
- **Wire**: `POST /scheduled-posts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ScheduledPostsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ScheduledPosts.CreateScheduledPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [422] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledPosts.CreateScheduledPostRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `CreateScheduledPostRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateScheduledPostRequest` | `createScheduledPostRequestSchema` | `src/models/create-scheduled-post-request.ts` |
| `ScheduledPostsResponse` | `scheduledPostsResponseSchema` | `src/models/scheduled-posts-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getScheduledPost

- **Signature**: `getScheduledPost(request: ScheduledPosts.GetScheduledPostRequest, options?: RequestOptions): ApiPromise<ScheduledPostsResponse, ScheduledPosts.GetScheduledPostError>`
- **Wire**: `GET /scheduled-posts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScheduledPostsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ScheduledPosts.GetScheduledPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [404] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledPosts.GetScheduledPostRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScheduledPostsResponse` | `scheduledPostsResponseSchema` | `src/models/scheduled-posts-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listScheduledPosts

- **Signature**: `listScheduledPosts(request?: ScheduledPosts.ListScheduledPostsRequest, options?: RequestOptions): ApiPromise<PostListEnvelope, ApiError>`
- **Wire**: `GET /scheduled-posts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostListEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ScheduledPosts.ListScheduledPostsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `from` | `query` | — | `Date` (date-time) | no | — |
| `to` | `query` | — | `Date` (date-time) | no | — |
| `status` | `query` | — | `PostStatus` | no | — |
| `platform` | `query` | — | `Platform` | no | — |
| `limit` | `query` | — | `number` | no | `25` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostStatus` | `postStatusSchema` | `src/models/post-status.ts` |
| `Platform` | `platformSchema` | `src/models/platform.ts` |
| `PostListEnvelope` | `postListEnvelopeSchema` | `src/models/post-list-envelope.ts` |

### updateScheduledPost

- **Signature**: `updateScheduledPost(request: ScheduledPosts.UpdateScheduledPostRequestParams, options?: RequestOptions): ApiPromise<ScheduledPostsResponseUpdateScheduledPost, ApiError>`
- **Wire**: `PATCH /scheduled-posts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ScheduledPostsResponseUpdateScheduledPost`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ScheduledPosts.UpdateScheduledPostRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `UpdateScheduledPostRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateScheduledPostRequest` | `updateScheduledPostRequestSchema` | `src/models/update-scheduled-post-request.ts` |
| `ScheduledPostsResponseUpdateScheduledPost` | `scheduledPostsResponseUpdateScheduledPostSchema` | `src/models/scheduled-posts-response-update-scheduled-post.ts` |


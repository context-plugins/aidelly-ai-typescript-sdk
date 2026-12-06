<!-- Generated file — do not edit; regenerated with the SDK. -->

# Posts — operations

Accessor: `client.posts` · Source: `src/resources/posts.ts` · 11 operations · Request and error types: namespace `Posts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### bulkCreatePosts

- **Signature**: `bulkCreatePosts(request: Posts.BulkCreatePostsRequest, options?: RequestOptions): ApiPromise<BulkPostsEnvelope, Posts.BulkCreatePostsError>`
- **Wire**: `POST /posts/bulk`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `BulkPostsEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.BulkCreatePostsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.BulkCreatePostsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |
| `body` | `body` | — | `PostsBulkRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostsBulkRequest` | `postsBulkRequestSchema` | `src/models/posts-bulk-request.ts` |
| `BulkPostsEnvelope` | `bulkPostsEnvelopeSchema` | `src/models/bulk-posts-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### cancelPost

- **Signature**: `cancelPost(request: Posts.CancelPostRequest, options?: RequestOptions): ApiPromise<PostEnvelope, Posts.CancelPostError>`
- **Wire**: `POST /posts/{id}/cancel`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.CancelPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [409] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi7"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.CancelPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostEnvelope` | `postEnvelopeSchema` | `src/models/post-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### createPost

- **Signature**: `createPost(request: Posts.CreatePostRequestParams, options?: RequestOptions): ApiPromise<PostEnvelope, Posts.CreatePostError>`
- **Wire**: `POST /posts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `PostEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.CreatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [409] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [422] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi7"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.CreatePostRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |
| `body` | `body` | — | `CreatePostRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePostRequest` | `createPostRequestSchema` | `src/models/create-post-request.ts` |
| `PostEnvelope` | `postEnvelopeSchema` | `src/models/post-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### createPostComment

- **Signature**: `createPostComment(request: Posts.CreatePostCommentRequest, options?: RequestOptions): ApiPromise<CommentEnvelope, Posts.CreatePostCommentError>`
- **Wire**: `POST /posts/{id}/comments`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CommentEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.CreatePostCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.CreatePostCommentRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `PostsCommentsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostsCommentsRequest` | `postsCommentsRequestSchema` | `src/models/posts-comments-request.ts` |
| `CommentEnvelope` | `commentEnvelopeSchema` | `src/models/comment-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### deletePostComment

- **Signature**: `deletePostComment(request: Posts.DeletePostCommentRequest, options?: RequestOptions): ApiPromise<PostsCommentsResponse, Posts.DeletePostCommentError>`
- **Wire**: `DELETE /posts/{id}/comments/{commentId}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostsCommentsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.DeletePostCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.DeletePostCommentRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `commentId` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostsCommentsResponse` | `postsCommentsResponseSchema` | `src/models/posts-comments-response.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### getPost

- **Signature**: `getPost(request: Posts.GetPostRequest, options?: RequestOptions): ApiPromise<PostEnvelope, Posts.GetPostError>`
- **Wire**: `GET /posts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.GetPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.GetPostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostEnvelope` | `postEnvelopeSchema` | `src/models/post-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### getPostAnalytics

- **Signature**: `getPostAnalytics(request: Posts.GetPostAnalyticsRequest, options?: RequestOptions): ApiPromise<PostsAnalyticsResponse, Posts.GetPostAnalyticsError>`
- **Wire**: `GET /posts/{id}/analytics`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostsAnalyticsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.GetPostAnalyticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.GetPostAnalyticsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `granularity` | `query` | — | `Granularity` | no |
| `from` | `query` | — | `Date` (date-time) | no |
| `to` | `query` | — | `Date` (date-time) | no |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Granularity` | `granularitySchema` | `src/models/granularity.ts` |
| `PostsAnalyticsResponse` | `postsAnalyticsResponseSchema` | `src/models/posts-analytics-response.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### listPostComments

- **Signature**: `listPostComments(request: Posts.ListPostCommentsRequest, options?: RequestOptions): ApiPromise<CommentListEnvelope, Posts.ListPostCommentsError>`
- **Wire**: `GET /posts/{id}/comments`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CommentListEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.ListPostCommentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.ListPostCommentsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommentListEnvelope` | `commentListEnvelopeSchema` | `src/models/comment-list-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### listPosts

- **Signature**: `listPosts(request?: Posts.ListPostsRequest, options?: RequestOptions): ApiPromise<PostListEnvelope, Posts.ListPostsError>`
- **Wire**: `GET /posts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostListEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.ListPostsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.ListPostsRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `platform` | `query` | — | `Platform` | no | — |
| `status` | `query` | — | `PostStatus` | no | — |
| `from` | `query` | — | `Date` (date-time) | no | — |
| `to` | `query` | — | `Date` (date-time) | no | — |
| `limit` | `query` | — | `number` | no | `25` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Platform` | `platformSchema` | `src/models/platform.ts` |
| `PostStatus` | `postStatusSchema` | `src/models/post-status.ts` |
| `PostListEnvelope` | `postListEnvelopeSchema` | `src/models/post-list-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### updatePost

- **Signature**: `updatePost(request: Posts.UpdatePostRequest, options?: RequestOptions): ApiPromise<PostEnvelope, Posts.UpdatePostError>`
- **Wire**: `PATCH /posts/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **Returns**: `PostEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.UpdatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [409] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi7"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.UpdatePostRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |
| `body` | `body` | — | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostEnvelope` | `postEnvelopeSchema` | `src/models/post-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |

### updatePostComment

- **Signature**: `updatePostComment(request: Posts.UpdatePostCommentRequest, options?: RequestOptions): ApiPromise<CommentEnvelope, Posts.UpdatePostCommentError>`
- **Wire**: `PATCH /posts/{id}/comments/{commentId}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CommentEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Posts.UpdatePostCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelopeAidellyPublicPostsApi"` [400] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi2"` [401] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi3"` [403] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi4"` [404] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi5"` [429] `ErrorEnvelopeAidellyPublicPostsApi` · `"errorEnvelopeAidellyPublicPostsApi6"` [500] `ErrorEnvelopeAidellyPublicPostsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.UpdatePostCommentRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `commentId` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `PostsCommentsRequestUpdatePostComment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostsCommentsRequestUpdatePostComment` | `postsCommentsRequestUpdatePostCommentSchema` | `src/models/posts-comments-request-update-post-comment.ts` |
| `CommentEnvelope` | `commentEnvelopeSchema` | `src/models/comment-envelope.ts` |
| `ErrorEnvelopeAidellyPublicPostsApi` | `errorEnvelopeAidellyPublicPostsApiSchema` | `src/models/error-envelope-aidelly-public-posts-api.ts` |


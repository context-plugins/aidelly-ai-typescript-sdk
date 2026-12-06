<!-- Generated file — do not edit; regenerated with the SDK. -->

# PostApprovals — operations

Accessor: `client.postApprovals` · Source: `src/resources/post-approvals.ts` · 3 operations · Request types: namespace `PostApprovals`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### actionPostApproval

- **Signature**: `actionPostApproval(request: PostApprovals.ActionPostApprovalRequest, options?: RequestOptions): ApiPromise<PostsApprovalsResponseActionPostApproval, ApiError>`
- **Wire**: `POST /posts/approvals`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `PostsApprovalsResponseActionPostApproval`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PostApprovals.ActionPostApprovalRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `PostApprovalActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostApprovalActionRequest` | `postApprovalActionRequestSchema` | `src/models/post-approval-action-request.ts` |
| `PostsApprovalsResponseActionPostApproval` | `postsApprovalsResponseActionPostApprovalSchema` | `src/models/posts-approvals-response-action-post-approval.ts` |

### listPendingApprovals

- **Signature**: `listPendingApprovals(request?: PostApprovals.ListPendingApprovalsRequest, options?: RequestOptions): ApiPromise<PostsApprovalsResponse, ApiError>`
- **Wire**: `GET /posts/approvals`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostsApprovalsResponse`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PostApprovals.ListPendingApprovalsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostsApprovalsResponse` | `postsApprovalsResponseSchema` | `src/models/posts-approvals-response.ts` |

### listPostApprovalEvents

- **Signature**: `listPostApprovalEvents(request: PostApprovals.ListPostApprovalEventsRequest, options?: RequestOptions): ApiPromise<PostsApprovalsEventsResponse, ApiError>`
- **Wire**: `GET /posts/approvals/{id}/events`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PostsApprovalsEventsResponse`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `PostApprovals.ListPostApprovalEventsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostsApprovalsEventsResponse` | `postsApprovalsEventsResponseSchema` | `src/models/posts-approvals-events-response.ts` |


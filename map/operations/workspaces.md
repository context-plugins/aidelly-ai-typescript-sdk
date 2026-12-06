<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workspaces — operations

Accessor: `client.workspaces` · Source: `src/resources/workspaces.ts` · 11 operations · Request and error types: namespace `Workspaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWorkspace

- **Signature**: `createWorkspace(request: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspacesResponse, Workspaces.CreateWorkspaceError>`
- **Wire**: `POST /workspaces`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WorkspacesResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.CreateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateWorkspaceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `WorkspacesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesRequest` | `workspacesRequestSchema` | `src/models/workspaces-request.ts` |
| `WorkspacesResponse` | `workspacesResponseSchema` | `src/models/workspaces-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### deleteWorkspace

- **Signature**: `deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspacesResponseDeleteWorkspace, Workspaces.DeleteWorkspaceError>`
- **Wire**: `DELETE /workspaces/{workspaceId}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspacesResponseDeleteWorkspace`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.DeleteWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteWorkspaceRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `confirmName` | `query` | `confirm_name` | `string` | yes |
| `reason` | `query` | — | `string` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesResponseDeleteWorkspace` | `workspacesResponseDeleteWorkspaceSchema` | `src/models/workspaces-response-delete-workspace.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getAgencyOverview

- **Signature**: `getAgencyOverview(request?: Workspaces.GetAgencyOverviewRequest, options?: RequestOptions): ApiPromise<AgencyOverviewResponse, Workspaces.GetAgencyOverviewError>`
- **Wire**: `GET /agency/overview`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AgencyOverviewResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.GetAgencyOverviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetAgencyOverviewRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tz` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgencyOverviewResponse` | `agencyOverviewResponseSchema` | `src/models/agency-overview-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getWorkspace

- **Signature**: `getWorkspace(request: Workspaces.GetWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspacesResponseGetWorkspace, Workspaces.GetWorkspaceError>`
- **Wire**: `GET /workspaces/{workspaceId}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspacesResponseGetWorkspace`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.GetWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [404] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesResponseGetWorkspace` | `workspacesResponseGetWorkspaceSchema` | `src/models/workspaces-response-get-workspace.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### inviteWorkspaceMember

- **Signature**: `inviteWorkspaceMember(request: Workspaces.InviteWorkspaceMemberRequest, options?: RequestOptions): ApiPromise<WorkspacesInvitationsResponse, Workspaces.InviteWorkspaceMemberError>`
- **Wire**: `POST /workspaces/{workspaceId}/invitations`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WorkspacesInvitationsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.InviteWorkspaceMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.InviteWorkspaceMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `WorkspacesInvitationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesInvitationsRequest` | `workspacesInvitationsRequestSchema` | `src/models/workspaces-invitations-request.ts` |
| `WorkspacesInvitationsResponse` | `workspacesInvitationsResponseSchema` | `src/models/workspaces-invitations-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listWorkspaceMembers

- **Signature**: `listWorkspaceMembers(request: Workspaces.ListWorkspaceMembersRequest, options?: RequestOptions): ApiPromise<WorkspacesMembersResponse, Workspaces.ListWorkspaceMembersError>`
- **Wire**: `GET /workspaces/{workspaceId}/members`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspacesMembersResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.ListWorkspaceMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [404] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListWorkspaceMembersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesMembersResponse` | `workspacesMembersResponseSchema` | `src/models/workspaces-members-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listWorkspaces

- **Signature**: `listWorkspaces(options?: RequestOptions): ApiPromise<WorkspacesEnvelope, Workspaces.ListWorkspacesError>`
- **Wire**: `GET /workspaces`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspacesEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.ListWorkspacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEnvelope` | `workspacesEnvelopeSchema` | `src/models/workspaces-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### removeWorkspaceMember

- **Signature**: `removeWorkspaceMember(request: Workspaces.RemoveWorkspaceMemberRequest, options?: RequestOptions): ApiPromise<WorkspacesMembersResponseRemoveWorkspaceMember, Workspaces.RemoveWorkspaceMemberError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/members`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspacesMembersResponseRemoveWorkspaceMember`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.RemoveWorkspaceMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.RemoveWorkspaceMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `userId` | `query` | `user_id` | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesMembersResponseRemoveWorkspaceMember` | `workspacesMembersResponseRemoveWorkspaceMemberSchema` | `src/models/workspaces-members-response-remove-workspace-member.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### revokeWorkspaceInvitation

- **Signature**: `revokeWorkspaceInvitation(request: Workspaces.RevokeWorkspaceInvitationRequest, options?: RequestOptions): ApiPromise<WorkspacesInvitationsResponseRevokeWorkspaceInvitation, Workspaces.RevokeWorkspaceInvitationError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/invitations`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WorkspacesInvitationsResponseRevokeWorkspaceInvitation`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.RevokeWorkspaceInvitationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.RevokeWorkspaceInvitationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `WorkspacesInvitationsRequestRevokeWorkspaceInvitation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesInvitationsRequestRevokeWorkspaceInvitation` | `workspacesInvitationsRequestRevokeWorkspaceInvitationSchema` | `src/models/workspaces-invitations-request-revoke-workspace-invitation.ts` |
| `WorkspacesInvitationsResponseRevokeWorkspaceInvitation` | `workspacesInvitationsResponseRevokeWorkspaceInvitationSchema` | `src/models/workspaces-invitations-response-revoke-workspace-invitation.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateWorkspace

- **Signature**: `updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspacesResponseUpdateWorkspace, Workspaces.UpdateWorkspaceError>`
- **Wire**: `PATCH /workspaces/{workspaceId}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WorkspacesResponseUpdateWorkspace`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.UpdateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateWorkspaceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `WorkspacesRequestUpdateWorkspace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesRequestUpdateWorkspace` | `workspacesRequestUpdateWorkspaceSchema` | `src/models/workspaces-request-update-workspace.ts` |
| `WorkspacesResponseUpdateWorkspace` | `workspacesResponseUpdateWorkspaceSchema` | `src/models/workspaces-response-update-workspace.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateWorkspaceMember

- **Signature**: `updateWorkspaceMember(request: Workspaces.UpdateWorkspaceMemberRequest, options?: RequestOptions): ApiPromise<WorkspacesMembersResponseUpdateWorkspaceMember, Workspaces.UpdateWorkspaceMemberError>`
- **Wire**: `PATCH /workspaces/{workspaceId}/members`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WorkspacesMembersResponseUpdateWorkspaceMember`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Workspaces.UpdateWorkspaceMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateWorkspaceMemberRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `WorkspacesMembersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesMembersRequest` | `workspacesMembersRequestSchema` | `src/models/workspaces-members-request.ts` |
| `WorkspacesMembersResponseUpdateWorkspaceMember` | `workspacesMembersResponseUpdateWorkspaceMemberSchema` | `src/models/workspaces-members-response-update-workspace-member.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


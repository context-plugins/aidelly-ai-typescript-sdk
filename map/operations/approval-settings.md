<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApprovalSettings — operations

Accessor: `client.approvalSettings` · Source: `src/resources/approval-settings.ts` · 2 operations · Request types: namespace `ApprovalSettings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApprovalSettings

- **Signature**: `getApprovalSettings(request: ApprovalSettings.GetApprovalSettingsRequest, options?: RequestOptions): ApiPromise<WorkspacesApprovalSettingsResponse, ApiError>`
- **Wire**: `GET /workspaces/{workspaceId}/approval-settings`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspacesApprovalSettingsResponse`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApprovalSettings.GetApprovalSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesApprovalSettingsResponse` | `workspacesApprovalSettingsResponseSchema` | `src/models/workspaces-approval-settings-response.ts` |

### updateApprovalSettings

- **Signature**: `updateApprovalSettings(request: ApprovalSettings.UpdateApprovalSettingsRequest, options?: RequestOptions): ApiPromise<WorkspacesApprovalSettingsResponseUpdateApprovalSettings, ApiError>`
- **Wire**: `PATCH /workspaces/{workspaceId}/approval-settings`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `WorkspacesApprovalSettingsResponseUpdateApprovalSettings`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApprovalSettings.UpdateApprovalSettingsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `WorkspacesApprovalSettingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesApprovalSettingsRequest` | `workspacesApprovalSettingsRequestSchema` | `src/models/workspaces-approval-settings-request.ts` |
| `WorkspacesApprovalSettingsResponseUpdateApprovalSettings` | `workspacesApprovalSettingsResponseUpdateApprovalSettingsSchema` | `src/models/workspaces-approval-settings-response-update-approval-settings.ts` |


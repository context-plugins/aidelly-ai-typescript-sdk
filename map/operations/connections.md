<!-- Generated file — do not edit; regenerated with the SDK. -->

# Connections — operations

Accessor: `client.connections` · Source: `src/resources/connections.ts` · 1 operation · Request and error types: namespace `Connections`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listSocialConnections

- **Signature**: `listSocialConnections(request?: Connections.ListSocialConnectionsRequest, options?: RequestOptions): ApiPromise<SocialConnectionsEnvelope, Connections.ListSocialConnectionsError>`
- **Wire**: `GET /social-connections`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SocialConnectionsEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Connections.ListSocialConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connections.ListSocialConnectionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SocialConnectionsEnvelope` | `socialConnectionsEnvelopeSchema` | `src/models/social-connections-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


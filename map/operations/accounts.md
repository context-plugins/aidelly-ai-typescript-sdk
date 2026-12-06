<!-- Generated file — do not edit; regenerated with the SDK. -->

# Accounts — operations

Accessor: `client.accounts` · Source: `src/resources/accounts.ts` · 3 operations · Request and error types: namespace `Accounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAccounts

- **Signature**: `listAccounts(request: Accounts.ListAccountsRequest, options?: RequestOptions): ApiPromise<AccountsEnvelope, Accounts.ListAccountsError>`
- **Wire**: `GET /accounts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountsEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Accounts.ListAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [401] `ErrorEnvelope` · `"errorEnvelope2"` [403] `ErrorEnvelope` · `"errorEnvelope3"` [429] `ErrorEnvelope` · `"errorEnvelope4"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.ListAccountsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | yes |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsEnvelope` | `accountsEnvelopeSchema` | `src/models/accounts-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listConnectionAttempts

- **Signature**: `listConnectionAttempts(request: Accounts.ListConnectionAttemptsRequest, options?: RequestOptions): ApiPromise<ConnectionAttemptsResponse, Accounts.ListConnectionAttemptsError>`
- **Wire**: `GET /connection-attempts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConnectionAttemptsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Accounts.ListConnectionAttemptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.ListConnectionAttemptsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `50` |
| `outcome` | `query` | — | `Outcome` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | yes | — |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Outcome` | `outcomeSchema` | `src/models/outcome.ts` |
| `ConnectionAttemptsResponse` | `connectionAttemptsResponseSchema` | `src/models/connection-attempts-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listPinterestBoards

- **Signature**: `listPinterestBoards(request: Accounts.ListPinterestBoardsRequest, options?: RequestOptions): ApiPromise<AccountsPinterestBoardsResponse, Accounts.ListPinterestBoardsError>`
- **Wire**: `GET /accounts/pinterest/boards`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountsPinterestBoardsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Accounts.ListPinterestBoardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [404] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.ListPinterestBoardsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `pageSize` | `query` | `page_size` | `number` | no | `50` |
| `bookmark` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | yes | — |
| `xAidellyBrandId` | `header` | `x-aidelly-brand-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsPinterestBoardsResponse` | `accountsPinterestBoardsResponseSchema` | `src/models/accounts-pinterest-boards-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# Prompts — operations

Accessor: `client.prompts` · Source: `src/resources/prompts.ts` · 2 operations · Request and error types: namespace `Prompts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listPrompts

- **Signature**: `listPrompts(request?: Prompts.ListPromptsRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Prompts.ListPromptsError>`
- **Wire**: `GET /prompts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Prompts.ListPromptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.ListPromptsRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `20` |
| `cursor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### runPrompt

- **Signature**: `runPrompt(request: Prompts.RunPromptRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Prompts.RunPromptError>`
- **Wire**: `POST /prompts/{id}/run`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Prompts.RunPromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.RunPromptRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `PromptsRunRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PromptsRunRequest` | `promptsRunRequestSchema` | `src/models/prompts-run-request.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


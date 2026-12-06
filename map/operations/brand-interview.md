<!-- Generated file — do not edit; regenerated with the SDK. -->

# BrandInterview — operations

Accessor: `client.brandInterview` · Source: `src/resources/brand-interview.ts` · 1 operation · Request types: namespace `BrandInterview`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### generateBrandInterviewQuestions

- **Signature**: `generateBrandInterviewQuestions(request: BrandInterview.GenerateBrandInterviewQuestionsRequest, options?: RequestOptions): ApiPromise<IdeasInterviewQuestionsResponse, ApiError>`
- **Wire**: `POST /ideas/interview/questions`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **Returns**: `IdeasInterviewQuestionsResponse`
- **Error**: `AidellyAiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `BrandInterview.GenerateBrandInterviewQuestionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `IdeasInterviewQuestionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdeasInterviewQuestionsRequest` | `ideasInterviewQuestionsRequestSchema` | `src/models/ideas-interview-questions-request.ts` |
| `IdeasInterviewQuestionsResponse` | `ideasInterviewQuestionsResponseSchema` | `src/models/ideas-interview-questions-response.ts` |


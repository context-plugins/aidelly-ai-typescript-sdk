<!-- Generated file — do not edit; regenerated with the SDK. -->

# ImageEditor — operations

Accessor: `client.imageEditor` · Source: `src/resources/image-editor.ts` · 1 operation · Request and error types: namespace `ImageEditor`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listImageEditorOutputs

- **Signature**: `listImageEditorOutputs(request?: ImageEditor.ListImageEditorOutputsRequest, options?: RequestOptions): ApiPromise<GenericListResponse, ImageEditor.ListImageEditorOutputsError>`
- **Wire**: `GET /image-editor/outputs`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GenericListResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `ImageEditor.ListImageEditorOutputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ImageEditor.ListImageEditorOutputsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `50` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenericListResponse` | `genericListResponseSchema` | `src/models/generic-list-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# Photos — operations

Accessor: `client.photos` · Source: `src/resources/photos.ts` · 1 operation · Request and error types: namespace `Photos`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPhoto

- **Signature**: `createPhoto(request: Photos.CreatePhotoRequestParams, options?: RequestOptions): ApiPromise<CreatePhotoResponse, Photos.CreatePhotoError>`
- **Wire**: `POST /photos`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `CreatePhotoResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Photos.CreatePhotoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"errorEnvelope8"` [502] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Photos.CreatePhotoRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `CreatePhotoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePhotoRequest` | `createPhotoRequestSchema` | `src/models/create-photo-request.ts` |
| `CreatePhotoResponse` | `createPhotoResponseSchema` | `src/models/create-photo-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


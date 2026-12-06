<!-- Generated file — do not edit; regenerated with the SDK. -->

# Activity — operations

Accessor: `client.activity` · Source: `src/resources/activity.ts` · 1 operation · Request and error types: namespace `Activity`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listActivity

- **Signature**: `listActivity(request?: Activity.ListActivityRequest, options?: RequestOptions): ApiPromise<ActivityListEnvelope, Activity.ListActivityError>`
- **Wire**: `GET /activity`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActivityListEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Activity.ListActivityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Activity.ListActivityRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `action` | `query` | — | `string` | no | — |
| `actorType` | `query` | `actor_type` | `ActorTypeListActivity` | no | — |
| `since` | `query` | — | `Date` (date-time) | no | — |
| `until` | `query` | — | `Date` (date-time) | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActorTypeListActivity` | `actorTypeListActivitySchema` | `src/models/actor-type-list-activity.ts` |
| `ActivityListEnvelope` | `activityListEnvelopeSchema` | `src/models/activity-list-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


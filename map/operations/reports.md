<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reports — operations

Accessor: `client.reports` · Source: `src/resources/reports.ts` · 8 operations · Request and error types: namespace `Reports`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReport

- **Signature**: `createReport(request: Reports.CreateReportRequest, options?: RequestOptions): ApiPromise<ReportsResponseWithDataAsDataReportsResponse, Reports.CreateReportError>`
- **Wire**: `POST /reports`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ReportsResponseWithDataAsDataReportsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.CreateReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [409] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.CreateReportRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `ReportsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsRequest` | `reportsRequestSchema` | `src/models/reports-request.ts` |
| `ReportsResponseWithDataAsDataReportsResponse` | `reportsResponseWithDataAsDataReportsResponseSchema` | `src/models/reports-response-with-data-as-data-reports-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### createReportSchedule

- **Signature**: `createReportSchedule(request: Reports.CreateReportScheduleRequest, options?: RequestOptions): ApiPromise<ReportsSchedulesResponseCreateReportSchedule, Reports.CreateReportScheduleError>`
- **Wire**: `POST /reports/schedules`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ReportsSchedulesResponseCreateReportSchedule`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.CreateReportScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.CreateReportScheduleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `ReportsSchedulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsSchedulesRequest` | `reportsSchedulesRequestSchema` | `src/models/reports-schedules-request.ts` |
| `ReportsSchedulesResponseCreateReportSchedule` | `reportsSchedulesResponseCreateReportScheduleSchema` | `src/models/reports-schedules-response-create-report-schedule.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### deleteReportSchedule

- **Signature**: `deleteReportSchedule(request: Reports.DeleteReportScheduleRequest, options?: RequestOptions): ApiPromise<ReportsSchedulesResponseDeleteReportSchedule, Reports.DeleteReportScheduleError>`
- **Wire**: `DELETE /reports/schedules/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportsSchedulesResponseDeleteReportSchedule`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.DeleteReportScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.DeleteReportScheduleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsSchedulesResponseDeleteReportSchedule` | `reportsSchedulesResponseDeleteReportScheduleSchema` | `src/models/reports-schedules-response-delete-report-schedule.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getReport

- **Signature**: `getReport(request: Reports.GetReportRequest, options?: RequestOptions): ApiPromise<ReportsResponseWithDataAsDataReportsResponse, Reports.GetReportError>`
- **Wire**: `GET /reports/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportsResponseWithDataAsDataReportsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.GetReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.GetReportRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsResponseWithDataAsDataReportsResponse` | `reportsResponseWithDataAsDataReportsResponseSchema` | `src/models/reports-response-with-data-as-data-reports-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getReportSchedule

- **Signature**: `getReportSchedule(request: Reports.GetReportScheduleRequest, options?: RequestOptions): ApiPromise<ReportsSchedulesResponseGetReportSchedule, Reports.GetReportScheduleError>`
- **Wire**: `GET /reports/schedules/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportsSchedulesResponseGetReportSchedule`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.GetReportScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.GetReportScheduleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsSchedulesResponseGetReportSchedule` | `reportsSchedulesResponseGetReportScheduleSchema` | `src/models/reports-schedules-response-get-report-schedule.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listReportSchedules

- **Signature**: `listReportSchedules(request?: Reports.ListReportSchedulesRequest, options?: RequestOptions): ApiPromise<ReportsSchedulesResponse, Reports.ListReportSchedulesError>`
- **Wire**: `GET /reports/schedules`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportsSchedulesResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.ListReportSchedulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.ListReportSchedulesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `active` | `query` | — | `boolean` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsSchedulesResponse` | `reportsSchedulesResponseSchema` | `src/models/reports-schedules-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listReports

- **Signature**: `listReports(request?: Reports.ListReportsRequest, options?: RequestOptions): ApiPromise<ReportsResponse, Reports.ListReportsError>`
- **Wire**: `GET /reports`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportsResponse`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.ListReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.ListReportsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `cursor` | `query` | — | `string` | no | — |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsResponse` | `reportsResponseSchema` | `src/models/reports-response.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateReportSchedule

- **Signature**: `updateReportSchedule(request: Reports.UpdateReportScheduleRequest, options?: RequestOptions): ApiPromise<ReportsSchedulesResponseUpdateReportSchedule, Reports.UpdateReportScheduleError>`
- **Wire**: `PUT /reports/schedules/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ReportsSchedulesResponseUpdateReportSchedule`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Reports.UpdateReportScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [409] `ErrorEnvelope` · `"errorEnvelope6"` [429] `ErrorEnvelope` · `"errorEnvelope7"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.UpdateReportScheduleRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `xAidellyWorkspaceId` | `header` | `x-aidelly-workspace-id` | `string` | no |
| `body` | `body` | — | `ReportsSchedulesRequestUpdateReportSchedule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportsSchedulesRequestUpdateReportSchedule` | `reportsSchedulesRequestUpdateReportScheduleSchema` | `src/models/reports-schedules-request-update-report-schedule.ts` |
| `ReportsSchedulesResponseUpdateReportSchedule` | `reportsSchedulesResponseUpdateReportScheduleSchema` | `src/models/reports-schedules-response-update-report-schedule.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


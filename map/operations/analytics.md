<!-- Generated file — do not edit; regenerated with the SDK. -->

# Analytics — operations

Accessor: `client.analytics` · Source: `src/resources/analytics.ts` · 5 operations · Request and error types: namespace `Analytics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aidelly-ai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAnalyticsSummary

- **Signature**: `getAnalyticsSummary(request?: Analytics.GetAnalyticsSummaryRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Analytics.GetAnalyticsSummaryError>`
- **Wire**: `GET /analytics/summary`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Analytics.GetAnalyticsSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.GetAnalyticsSummaryRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `timeframe` | `query` | `string` | no | `"7d"` |
| `startDate` | `query` | `string` (date) | no | — |
| `endDate` | `query` | `string` (date) | no | — |
| `includeInsights` | `query` | `boolean` | no | `true` |
| `includeActivity` | `query` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### getAnalyticsUnified

- **Signature**: `getAnalyticsUnified(request: Analytics.GetAnalyticsUnifiedRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Analytics.GetAnalyticsUnifiedError>`
- **Wire**: `GET /analytics/unified`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Analytics.GetAnalyticsUnifiedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.GetAnalyticsUnifiedRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `string` (date) | yes |
| `to` | `query` | `string` (date) | yes |
| `platforms` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### listAnalyticsInsights

- **Signature**: `listAnalyticsInsights(request?: Analytics.ListAnalyticsInsightsRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Analytics.ListAnalyticsInsightsError>`
- **Wire**: `GET /analytics/insights`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Analytics.ListAnalyticsInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.ListAnalyticsInsightsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `platforms` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `10` |
| `type` | `query` | `string` | no | — |
| `dismissed` | `query` | `Dismissed` | no | — |
| `cursor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Dismissed` | `dismissedSchema` | `src/models/dismissed.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### regenerateAnalyticsInsights

- **Signature**: `regenerateAnalyticsInsights(request: Analytics.RegenerateAnalyticsInsightsRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Analytics.RegenerateAnalyticsInsightsError>`
- **Wire**: `POST /analytics/insights`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Analytics.RegenerateAnalyticsInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [429] `ErrorEnvelope` · `"errorEnvelope5"` [500] `ErrorEnvelope` · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.RegenerateAnalyticsInsightsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `AnalyticsInsightsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyticsInsightsRequest` | `analyticsInsightsRequestSchema` | `src/models/analytics-insights-request.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |

### updateAnalyticsInsight

- **Signature**: `updateAnalyticsInsight(request: Analytics.UpdateAnalyticsInsightRequest, options?: RequestOptions): ApiPromise<UsageEnvelope, Analytics.UpdateAnalyticsInsightError>`
- **Wire**: `PATCH /analytics/insights`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `UsageEnvelope`
- **Error**: `AidellyAiError` with `kind: "api"`, an instance of `Analytics.UpdateAnalyticsInsightError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorEnvelope"` [400] `ErrorEnvelope` · `"errorEnvelope2"` [401] `ErrorEnvelope` · `"errorEnvelope3"` [403] `ErrorEnvelope` · `"errorEnvelope4"` [404] `ErrorEnvelope` · `"errorEnvelope5"` [429] `ErrorEnvelope` · `"errorEnvelope6"` [500] `ErrorEnvelope` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.UpdateAnalyticsInsightRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | yes |
| `body` | `body` | — | `AnalyticsInsightsRequestUpdateAnalyticsInsight` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyticsInsightsRequestUpdateAnalyticsInsight` | `analyticsInsightsRequestUpdateAnalyticsInsightSchema` | `src/models/analytics-insights-request-update-analytics-insight.ts` |
| `UsageEnvelope` | `usageEnvelopeSchema` | `src/models/usage-envelope.ts` |
| `ErrorEnvelope` | `errorEnvelopeSchema` | `src/models/error-envelope.ts` |


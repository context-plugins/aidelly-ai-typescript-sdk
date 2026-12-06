import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  analyticsInsightsRequestUpdateAnalyticsInsightSchema,
  type AnalyticsInsightsRequestUpdateAnalyticsInsight,
} from "../models/analytics-insights-request-update-analytics-insight.js";
import {
  analyticsInsightsRequestSchema,
  type AnalyticsInsightsRequest,
} from "../models/analytics-insights-request.js";
import { dismissedSchema, type Dismissed } from "../models/dismissed.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import { usageEnvelopeSchema, type UsageEnvelope } from "../models/usage-envelope.js";
import type { Servers } from "../servers.js";

export class Analytics {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get analytics summary
   *
   * @remarks
   * Get aggregated analytics summary for a workspace. Workspace context is required (pass
   * workspace_id via x-aidelly-workspace-id header or MCP workspace_id). Metrics are aggregated
   * across all connected accounts in the workspace.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Analytics.GetAnalyticsSummaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAnalyticsSummary(
    request: Analytics.GetAnalyticsSummaryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Analytics.GetAnalyticsSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analytics/summary"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "timeframe", value: request.timeframe, schema: s.defaulted(s.string(), "7d") },
          { name: "startDate", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "endDate", value: request.endDate, schema: s.optional(s.dateOnly()) },
          { name: "includeInsights", value: request.includeInsights, schema: s.defaulted(s.boolean(), true) },
          {
            name: "includeActivity",
            value: request.includeActivity,
            schema: s.defaulted(s.boolean(), false),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Analytics.GetAnalyticsSummaryError,
      },
      options,
    );
  }

  /**
   * Get unified analytics rows
   *
   * @remarks
   * Fetch unified analytics rows (mart + live provider data) for a workspace. X data is never read
   * live here; it comes from the last in-app refresh or nightly run. Workspace context is required
   * (pass workspace_id via x-aidelly-workspace-id header or MCP workspace_id). Each row represents
   * metrics for a post/account on a specific date. Date parameters must be ISO dates (YYYY-MM-DD);
   * full ISO timestamps are rejected.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Analytics.GetAnalyticsUnifiedError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAnalyticsUnified(
    request: Analytics.GetAnalyticsUnifiedRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Analytics.GetAnalyticsUnifiedError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analytics/unified"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.dateOnly() },
          { name: "to", value: request.to, schema: s.dateOnly() },
          { name: "platforms", value: request.platforms, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Analytics.GetAnalyticsUnifiedError,
      },
      options,
    );
  }

  /**
   * List analytics insights
   *
   * @remarks
   * List AI-generated analytics insights for a workspace. Workspace context is required (pass
   * workspace_id via x-aidelly-workspace-id header or MCP workspace_id). Insights are only
   * available after generation (via POST /analytics/insights or in-app).
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Analytics.ListAnalyticsInsightsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAnalyticsInsights(
    request: Analytics.ListAnalyticsInsightsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Analytics.ListAnalyticsInsightsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analytics/insights"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "platforms", value: request.platforms, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 10) },
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "dismissed", value: request.dismissed, schema: s.optional(s.lazy(() => dismissedSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Analytics.ListAnalyticsInsightsError,
      },
      options,
    );
  }

  /**
   * Regenerate analytics insights
   *
   * @remarks
   * Trigger AI-powered analytics insights generation for a workspace. Workspace context is required
   * (pass workspace_id via x-aidelly-workspace-id header or MCP workspace_id).
   *
   * @returns Insights envelope. With `coach: true` and enough data the response keeps `insights[]`
   * (one entry per coach pattern, `metadata.coachRunId` and `metadata.evidencePostIds`) and adds
   * `coach` with `runId`, `summary`, `patterns`, `repeat`, `change` and `testNext`; the run is
   * saved with trigger `api`. `coach.runId` is null when the run could not be saved; the call was
   * still charged and the result is complete. When the coach could not run, `coachUnavailable` is
   * `disabled`, `insufficient_data` or `generation_failed`, `insights[]` is the rule-based output,
   * and nothing is charged.
   *
   * @throws {@link Analytics.RegenerateAnalyticsInsightsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  regenerateAnalyticsInsights(
    request: Analytics.RegenerateAnalyticsInsightsRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Analytics.RegenerateAnalyticsInsightsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/analytics/insights"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: analyticsInsightsRequestSchema },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Analytics.RegenerateAnalyticsInsightsError,
      },
      options,
    );
  }

  /**
   * Apply analytics insight action
   *
   * @remarks
   * Perform an action on an analytics insight (view, dismiss, act_upon). Workspace context is
   * required (pass workspace_id via x-aidelly-workspace-id header or MCP workspace_id).
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Analytics.UpdateAnalyticsInsightError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAnalyticsInsight(
    request: Analytics.UpdateAnalyticsInsightRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Analytics.UpdateAnalyticsInsightError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/analytics/insights"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: analyticsInsightsRequestUpdateAnalyticsInsightSchema,
        },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Analytics.UpdateAnalyticsInsightError,
      },
      options,
    );
  }
}

export namespace Analytics {
  export type GetAnalyticsSummaryRequest = {
    /** Time window in days (e.g. 7d, 30d). Min: 1d, Max: 365d. Default: 7d @default "7d" */
    timeframe?: string;
    /** ISO date string (YYYY-MM-DD). Overrides timeframe if provided. */
    startDate?: string;
    /** ISO date string (YYYY-MM-DD). End of range (inclusive). */
    endDate?: string;
    /** Include AI-generated insights (if available). @default true */
    includeInsights?: boolean;
    /** Include recent activity logs (reserved for future use). @default false */
    includeActivity?: boolean;
  };

  export const getAnalyticsSummaryRequestSchema: Schema<GetAnalyticsSummaryRequest> = s.lazySchema(() =>
    s.object<GetAnalyticsSummaryRequest>({
      timeframe: s.defaulted(s.string().check(s.pattern("^\\d+d$")), "7d"),
      startDate: s.optional(s.dateOnly()),
      endDate: s.optional(s.dateOnly()),
      includeInsights: s.defaulted(s.boolean(), true),
      includeActivity: s.defaulted(s.boolean(), false),
    }),
  );

  export class GetAnalyticsSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnalyticsSummaryError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type GetAnalyticsUnifiedRequest = {
    /** Start date (YYYY-MM-DD, required). ISO timestamps will be rejected. */
    from: string;
    /** End date (YYYY-MM-DD, required, inclusive). ISO timestamps will be rejected. */
    to: string;
    /**
     * Comma-separated list of platforms to include (e.g. x,instagram,tiktok). If omitted, all
     * platforms are returned.
     */
    platforms?: string;
  };

  export class GetAnalyticsUnifiedError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnalyticsUnifiedError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListAnalyticsInsightsRequest = {
    /** Comma-separated list of platforms to filter by (e.g. x,instagram). */
    platforms?: string;
    /** Maximum number of insights to return. Default: 10 @default 10 */
    limit?: number;
    /** Filter by insight type (e.g. performance, content, engagement). */
    type?: string;
    /** Filter by dismissed status. If omitted, returns both. */
    dismissed?: Dismissed;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page. When both `cursor` and
     * offset-style parameters are sent, the cursor wins.
     */
    cursor?: string;
  };

  export const listAnalyticsInsightsRequestSchema: Schema<ListAnalyticsInsightsRequest> = s.lazySchema(() =>
    s.object<ListAnalyticsInsightsRequest>({
      platforms: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      type: s.optional(s.string()),
      dismissed: s.optional(s.lazy(() => dismissedSchema)),
      cursor: s.optional(s.string().check(s.maxLength(512))),
    }),
  );

  export class ListAnalyticsInsightsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalyticsInsightsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type RegenerateAnalyticsInsightsRequest = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: AnalyticsInsightsRequest;
  };

  export const regenerateAnalyticsInsightsRequestSchema: Schema<RegenerateAnalyticsInsightsRequest> =
    s.lazySchema(() =>
      s.object<RegenerateAnalyticsInsightsRequest>({
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        body: analyticsInsightsRequestSchema,
      }),
    );

  export class RegenerateAnalyticsInsightsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegenerateAnalyticsInsightsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAnalyticsInsightRequest = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: AnalyticsInsightsRequestUpdateAnalyticsInsight;
  };

  export const updateAnalyticsInsightRequestSchema: Schema<UpdateAnalyticsInsightRequest> = s.lazySchema(() =>
    s.object<UpdateAnalyticsInsightRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: analyticsInsightsRequestUpdateAnalyticsInsightSchema,
    }),
  );

  export class UpdateAnalyticsInsightError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnalyticsInsightError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

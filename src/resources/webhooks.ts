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
  createWebhookRequestInternalSchema,
  createWebhookRequestSchema,
  type CreateWebhookRequest,
} from "../models/create-webhook-request.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import {
  statusAidellyPublicWebhooksApiSchema,
  type StatusAidellyPublicWebhooksApi,
} from "../models/status-aidelly-public-webhooks-api.js";
import { usageEnvelopeSchema, type UsageEnvelope } from "../models/usage-envelope.js";
import { webhookEnvelopeSchema, type WebhookEnvelope } from "../models/webhook-envelope.js";
import {
  webhooksDeliveriesResponseSchema,
  type WebhooksDeliveriesResponse,
} from "../models/webhooks-deliveries-response.js";
import type { Servers } from "../servers.js";

export class Webhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create webhook subscription
   *
   * @remarks
   * The response returns `webhook.secret` (generated unless you send `secret`). Each delivery is a
   * POST with headers `x-aidelly-event`, `x-aidelly-event-id`, `x-aidelly-timestamp` (ISO-8601, new
   * per attempt), and `x-aidelly-signature: sha256=`, an HMAC-SHA256 keyed with the secret over
   * `${timestamp}.${rawBody}`. Verify against the raw body with a constant-time compare. No time
   * window is enforced server-side; reject timestamps older than 5 minutes. Non-2xx responses are
   * retried. Events: `post.created`, `post.scheduled`, `post.published`, `post.failed`,
   * `post.canceled`, `inbox.item.created`, and `inbox.lead.captured`. `inbox.lead.captured` fires
   * once per AI DM agent conversation, when the agent first collects an email or phone number; its
   * `data` is `lead_id` (the conversation id, readable with GET /inbox/leads/{id}), `profile_id`,
   * `platform`, `participant_id`, `participant_handle`, `stage`, `collected` (string fields) and
   * `captured_at`. It never carries the conversation transcript, and its event id is stable per
   * lead, so dedupe on `x-aidelly-event-id`.
   *
   * @returns Webhook created
   *
   * @throws {@link Webhooks.CreateWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWebhook(
    request: Webhooks.CreateWebhookRequestParams,
    options?: RequestOptions,
  ): ApiPromise<WebhookEnvelope, Webhooks.CreateWebhookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/webhooks"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() },
          {
            name: "x-aidelly-workspace-id",
            value: request.xAidellyWorkspaceId,
            schema: s.optional(s.string()),
          },
          { name: "x-aidelly-brand-id", value: request.xAidellyBrandId, schema: s.optional(s.string()) },
        ],
        body: { kind: "json", value: request.body, schema: createWebhookRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: webhookEnvelopeSchema },
        errorFactory: Webhooks.CreateWebhookError,
      },
      options,
    );
  }

  /**
   * Delete webhook subscription
   *
   * @remarks
   * Delete a webhook subscription by ID.
   *
   * @returns Webhook deleted
   *
   * @throws {@link Webhooks.DeleteWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWebhook(
    request: Webhooks.DeleteWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Webhooks.DeleteWebhookError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/webhooks/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() },
          {
            name: "x-aidelly-workspace-id",
            value: request.xAidellyWorkspaceId,
            schema: s.optional(s.string()),
          },
          { name: "x-aidelly-brand-id", value: request.xAidellyBrandId, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Webhooks.DeleteWebhookError,
      },
      options,
    );
  }

  /**
   * List webhook delivery attempts
   *
   * @remarks
   * Delivery history for one webhook subscription, newest first.
   *
   * `status` values:
   *
   * - `pending` — queued, not yet attempted
   * - `delivered` — a 2xx was received
   * - `failed` — will be retried; `next_attempt_at` is when
   * - `dead_letter` — retries exhausted, or the webhook was disabled or deleted. These are never
   *   retried again.
   *
   * Cursor-paginated — see docs/public-api/pagination.md.
   *
   * @returns Delivery list
   *
   * @throws {@link Webhooks.ListWebhookDeliveriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookDeliveries(
    request: Webhooks.ListWebhookDeliveriesRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhooksDeliveriesResponse, Webhooks.ListWebhookDeliveriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhooks/{id}/deliveries"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusAidellyPublicWebhooksApiSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [
          {
            name: "x-aidelly-workspace-id",
            value: request.xAidellyWorkspaceId,
            schema: s.optional(s.string()),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhooksDeliveriesResponseSchema },
        errorFactory: Webhooks.ListWebhookDeliveriesError,
      },
      options,
    );
  }

  /**
   * List webhook subscriptions
   *
   * @remarks
   * List webhook subscriptions for post lifecycle and inbox events.
   *
   * @returns Webhook subscriptions listed
   *
   * @throws {@link Webhooks.ListWebhooksError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhooks(
    request: Webhooks.ListWebhooksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Webhooks.ListWebhooksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhooks"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [
          {
            name: "x-aidelly-workspace-id",
            value: request.xAidellyWorkspaceId,
            schema: s.optional(s.string()),
          },
          { name: "x-aidelly-brand-id", value: request.xAidellyBrandId, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Webhooks.ListWebhooksError,
      },
      options,
    );
  }
}

export namespace Webhooks {
  export type CreateWebhookRequestParams = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
    body: CreateWebhookRequest;
  };

  export const createWebhookRequestParamsSchema: Schema<CreateWebhookRequestParams> = s.lazySchema(() =>
    s.object<CreateWebhookRequestParams>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
      body: createWebhookRequestSchema,
    }),
  );

  export class CreateWebhookError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWebhookError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type DeleteWebhookRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export const deleteWebhookRequestSchema: Schema<DeleteWebhookRequest> = s.lazySchema(() =>
    s.object<DeleteWebhookRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
    }),
  );

  export class DeleteWebhookError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWebhookError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListWebhookDeliveriesRequest = {
    id: string;
    status?: StatusAidellyPublicWebhooksApi;
    /** Page size. Use `cursor` to page beyond this many results. @default 25 */
    limit?: number;
    /** Opaque cursor from a previous response's `next_cursor`. Omit to start at the first page. */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listWebhookDeliveriesRequestSchema: Schema<ListWebhookDeliveriesRequest> = s.lazySchema(() =>
    s.object<ListWebhookDeliveriesRequest>({
      id: s.string(),
      status: s.optional(s.lazy(() => statusAidellyPublicWebhooksApiSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class ListWebhookDeliveriesError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhookDeliveriesError> = [
      { on: 404, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListWebhooksRequest = {
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export class ListWebhooksError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhooksError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

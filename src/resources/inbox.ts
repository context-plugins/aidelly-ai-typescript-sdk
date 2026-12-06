import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import {
  inboxAutomationsRequestUpdateInboxAutomationInternalSchema,
  inboxAutomationsRequestUpdateInboxAutomationSchema,
  type InboxAutomationsRequestUpdateInboxAutomation,
} from "../models/inbox-automations-request-update-inbox-automation.js";
import {
  inboxAutomationsRequestInternalSchema,
  inboxAutomationsRequestSchema,
  type InboxAutomationsRequest,
} from "../models/inbox-automations-request.js";
import { stageSchema, type Stage } from "../models/stage.js";
import { usageEnvelopeSchema, type UsageEnvelope } from "../models/usage-envelope.js";
import type { Servers } from "../servers.js";

export class Inbox {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create inbox automation
   *
   * @remarks
   * Requires a workspace-scoped API key (or the X-Aidelly-Workspace-Id header). `platform` is
   * optional and is derived from the selected account; supplying one that disagrees with the
   * account is rejected. The account must be an Instagram account or Facebook Page the workspace
   * has connected and not hidden via its sub-account allowlist.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.CreateInboxAutomationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInboxAutomation(
    request: Inbox.CreateInboxAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.CreateInboxAutomationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/inbox/automations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: inboxAutomationsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.CreateInboxAutomationError,
      },
      options,
    );
  }

  /**
   * Delete inbox automation
   *
   * @remarks
   * Delete an inbox automatic reply rule by id. Removes its configuration so the rule no longer
   * handles future triggers; returns the deletion result. Retry-safe: a repeat call with the same
   * idempotency_key returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.DeleteInboxAutomationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInboxAutomation(
    request: Inbox.DeleteInboxAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.DeleteInboxAutomationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/inbox/automations/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.DeleteInboxAutomationError,
      },
      options,
    );
  }

  /**
   * Generate AI reply draft for inbox item
   *
   * @remarks
   * Generate an AI reply draft for an inbox item by id. Returns suggested reply text and attempts
   * to save it on the item, replacing any earlier AI draft. Spends AI credits. Sends nothing;
   * aidelly_reply_to_inbox_item sends a reply. Retry-safe: a repeat call with the same
   * idempotency_key returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.DraftInboxReplyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  draftInboxReply(
    request: Inbox.DraftInboxReplyRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.DraftInboxReplyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/inbox/items/{id}/ai-draft"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.DraftInboxReplyError,
      },
      options,
    );
  }

  /**
   * Get an AI DM agent lead
   *
   * @remarks
   * One lead by id (the agent conversation id, as returned by the list and by the
   * `inbox.lead.captured` webhook's `data.lead_id`). Same fields and access rules as the list. A
   * conversation in another workspace or without a captured lead returns 404. Never the transcript
   * or summary.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.GetInboxLeadError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInboxLead(
    request: Inbox.GetInboxLeadRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.GetInboxLeadError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/inbox/leads/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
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
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.GetInboxLeadError,
      },
      options,
    );
  }

  /**
   * List inbox automations
   *
   * @remarks
   * List configured social inbox automation rules for the selected workspace, including their
   * trigger and response settings. Reading rules does not enable them or send messages.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.ListInboxAutomationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInboxAutomations(options?: RequestOptions): ApiPromise<UsageEnvelope, Inbox.ListInboxAutomationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/inbox/automations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.ListInboxAutomationsError,
      },
      options,
    );
  }

  /**
   * List inbox items
   *
   * @remarks
   * List social inbox messages and comments available in the selected workspace. Returns inbox
   * items for triage or selecting an item to reply to; follow next_cursor for additional pages.
   * Does not send replies.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.ListInboxItemsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInboxItems(
    request: Inbox.ListInboxItemsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.ListInboxItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/inbox/items"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [{ name: "cursor", value: request.cursor, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.ListInboxItemsError,
      },
      options,
    );
  }

  /**
   * List AI DM agent leads
   *
   * @remarks
   * Leads the AI DM agent captured: one per agent conversation whose `lead_captured_at` is set (the
   * first email or phone number the agent collected). Newest capture first. Each item carries `id`
   * (the agent conversation id), `profile_id`, `platform`, `platform_account_id`, `participant`
   * (`id`, `handle`), `stage`, `status`, `status_reason`, `collected` (string fields such as
   * `email`, `phone`, `name` and the agent profile's custom fields), `captured_at`,
   * `last_inbound_at`, `created_at` and `updated_at`. Never the conversation transcript or summary.
   * Needs a workspace in scope (workspace-scoped key or `X-Aidelly-Workspace-Id`) and an owner,
   * admin or member role; the client role gets 403 because leads are personal data. Returns an
   * empty page while the AI DM agent is not enabled.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.ListInboxLeadsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInboxLeads(
    request: Inbox.ListInboxLeadsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.ListInboxLeadsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/inbox/leads"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "stage", value: request.stage, schema: s.optional(s.lazy(() => stageSchema)) },
          { name: "since", value: request.since, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.ListInboxLeadsError,
      },
      options,
    );
  }

  /**
   * Respond to inbox item
   *
   * @remarks
   * Send a reply to the message, comment or review behind an inbox item, with the reply text in
   * body.message. Sends through the connected account on Instagram (DMs and comments), Mastodon and
   * Google Business Profile reviews; on other platforms the item is marked handled and nothing is
   * sent (sent: false), and an empty message also sends nothing. Returns the sent status and the
   * provider message id when available. Retry-safe: a repeat call with the same idempotency_key
   * returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.RespondInboxItemError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  respondInboxItem(
    request: Inbox.RespondInboxItemRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.RespondInboxItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/inbox/items/{id}/respond"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.RespondInboxItemError,
      },
      options,
    );
  }

  /**
   * Update inbox automation
   *
   * @remarks
   * Every field is optional; supply at least one. Changing `platformAccountId` requires a
   * workspace-scoped API key (or the X-Aidelly-Workspace-Id header), moves the stored `platform` to
   * the selected account's platform, and clears Instagram-only fields when the rule moves onto a
   * Facebook Page.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Inbox.UpdateInboxAutomationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateInboxAutomation(
    request: Inbox.UpdateInboxAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Inbox.UpdateInboxAutomationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/inbox/automations/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: inboxAutomationsRequestUpdateInboxAutomationInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Inbox.UpdateInboxAutomationError,
      },
      options,
    );
  }
}

export namespace Inbox {
  export type CreateInboxAutomationRequest = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: InboxAutomationsRequest;
  };

  export const createInboxAutomationRequestSchema: Schema<CreateInboxAutomationRequest> = s.lazySchema(() =>
    s.object<CreateInboxAutomationRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: inboxAutomationsRequestSchema,
    }),
  );

  export class CreateInboxAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInboxAutomationError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type DeleteInboxAutomationRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
  };

  export const deleteInboxAutomationRequestSchema: Schema<DeleteInboxAutomationRequest> = s.lazySchema(() =>
    s.object<DeleteInboxAutomationRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
    }),
  );

  export class DeleteInboxAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInboxAutomationError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type DraftInboxReplyRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
  };

  export const draftInboxReplyRequestSchema: Schema<DraftInboxReplyRequest> = s.lazySchema(() =>
    s.object<DraftInboxReplyRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
    }),
  );

  export class DraftInboxReplyError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<DraftInboxReplyError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type GetInboxLeadRequest = {
    /** Lead id (the agent conversation id). */
    id: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export class GetInboxLeadError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInboxLeadError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export class ListInboxAutomationsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInboxAutomationsError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListInboxItemsRequest = {
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page. When both `cursor` and
     * offset-style parameters are sent, the cursor wins.
     */
    cursor?: string;
  };

  export const listInboxItemsRequestSchema: Schema<ListInboxItemsRequest> = s.lazySchema(() =>
    s.object<ListInboxItemsRequest>({
      cursor: s.optional(s.string().check(s.maxLength(512))),
    }),
  );

  export class ListInboxItemsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInboxItemsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListInboxLeadsRequest = {
    /** Only leads currently at this qualification stage. */
    stage?: Stage;
    /**
     * Only leads captured at or after this ISO-8601 date-time (with offset, e.g.
     * `2026-10-01T00:00:00Z`).
     */
    since?: Date;
    /** Page size, 1-100. Default 25. */
    limit?: number;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page.
     */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listInboxLeadsRequestSchema: Schema<ListInboxLeadsRequest> = s.lazySchema(() =>
    s.object<ListInboxLeadsRequest>({
      stage: s.optional(s.lazy(() => stageSchema)),
      since: s.optional(s.dateTime()),
      limit: s.optional(s.int().check(s.gte(1), s.lte(100))),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class ListInboxLeadsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInboxLeadsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type RespondInboxItemRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
  };

  export const respondInboxItemRequestSchema: Schema<RespondInboxItemRequest> = s.lazySchema(() =>
    s.object<RespondInboxItemRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
    }),
  );

  export class RespondInboxItemError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<RespondInboxItemError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type UpdateInboxAutomationRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: InboxAutomationsRequestUpdateInboxAutomation;
  };

  export const updateInboxAutomationRequestSchema: Schema<UpdateInboxAutomationRequest> = s.lazySchema(() =>
    s.object<UpdateInboxAutomationRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: inboxAutomationsRequestUpdateInboxAutomationSchema,
    }),
  );

  export class UpdateInboxAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInboxAutomationError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

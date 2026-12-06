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
  createScheduledPostRequestInternalSchema,
  createScheduledPostRequestSchema,
  type CreateScheduledPostRequest,
} from "../models/create-scheduled-post-request.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import { platformSchema, type Platform } from "../models/platform.js";
import { postListEnvelopeSchema, type PostListEnvelope } from "../models/post-list-envelope.js";
import { postStatusSchema, type PostStatus } from "../models/post-status.js";
import {
  scheduledPostsResponseCancelScheduledPostSchema,
  type ScheduledPostsResponseCancelScheduledPost,
} from "../models/scheduled-posts-response-cancel-scheduled-post.js";
import {
  scheduledPostsResponseUpdateScheduledPostInternalSchema,
  type ScheduledPostsResponseUpdateScheduledPost,
} from "../models/scheduled-posts-response-update-scheduled-post.js";
import {
  scheduledPostsResponseInternalSchema,
  type ScheduledPostsResponse,
} from "../models/scheduled-posts-response.js";
import {
  updateScheduledPostRequestInternalSchema,
  updateScheduledPostRequestSchema,
  type UpdateScheduledPostRequest,
} from "../models/update-scheduled-post-request.js";
import type { Servers } from "../servers.js";

/**
 * Scheduled posts API, including compose-time auto-recycle (#847) and the self-healing publish
 * audit trail (#852). Public API preview.
 */
export class ScheduledPosts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel a scheduled post
   *
   * @remarks
   * Cancel a scheduled calendar post in the workspace and its pending auto-recycle entries (reposts
   * and reshares waiting on it). Statuses become canceled and the records are kept. Requires a
   * workspace-scoped key or workspace_id. aidelly_cancel_post cancels only the single post.
   * Retry-safe: a repeat call with the same idempotency_key returns the original result.
   *
   * @returns Cancelled
   *
   * @throws {@link ScheduledPosts.CancelScheduledPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelScheduledPost(
    request: ScheduledPosts.CancelScheduledPostRequest,
    options?: RequestOptions,
  ): ApiPromise<ScheduledPostsResponseCancelScheduledPost, ScheduledPosts.CancelScheduledPostError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/scheduled-posts/{id}"),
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scheduledPostsResponseCancelScheduledPostSchema },
        errorFactory: ScheduledPosts.CancelScheduledPostError,
      },
      options,
    );
  }

  /**
   * Schedule a post with optional auto-recycle entries
   *
   * @remarks
   * Public API preview. Accepts `recycle` array (up to 3 reposts and 3 reshares) for compose-time
   * auto-recycle (#847). When the workspace has Team Approvals on and the caller is a member, the
   * post lands in `approval_status = pending` instead of publishing immediately. Bare media-library
   * UUIDs in `payload.media` are resolved within the selected workspace before the post is stored.
   *
   * @returns Scheduled post created
   *
   * @throws {@link ScheduledPosts.CreateScheduledPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createScheduledPost(
    request: ScheduledPosts.CreateScheduledPostRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ScheduledPostsResponse, ScheduledPosts.CreateScheduledPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/scheduled-posts"),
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
        ],
        body: { kind: "json", value: request.body, schema: createScheduledPostRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: scheduledPostsResponseInternalSchema },
        errorFactory: ScheduledPosts.CreateScheduledPostError,
      },
      options,
    );
  }

  /**
   * Get one scheduled post
   *
   * @remarks
   * Read one scheduled post, including its recycle plan and approval state. Read-only.
   *
   * @returns Scheduled post detail
   *
   * @throws {@link ScheduledPosts.GetScheduledPostError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getScheduledPost(
    request: ScheduledPosts.GetScheduledPostRequest,
    options?: RequestOptions,
  ): ApiPromise<ScheduledPostsResponse, ScheduledPosts.GetScheduledPostError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/scheduled-posts/{id}"),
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
        success: { kind: "json", schema: scheduledPostsResponseInternalSchema },
        errorFactory: ScheduledPosts.GetScheduledPostError,
      },
      options,
    );
  }

  /**
   * List scheduled posts for the workspace
   *
   * @remarks
   * Public API preview. Surfaces every scheduled_post including compose-time recycle entries (#847)
   * and approval state (#788).
   *
   * @returns Scheduled post list
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listScheduledPosts(
    request: ScheduledPosts.ListScheduledPostsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PostListEnvelope, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/scheduled-posts"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateTime()) },
          { name: "to", value: request.to, schema: s.optional(s.dateTime()) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => postStatusSchema)) },
          { name: "platform", value: request.platform, schema: s.optional(s.lazy(() => platformSchema)) },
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
        success: { kind: "json", schema: postListEnvelopeSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update a scheduled post (caption, schedule, recycle plan)
   *
   * @remarks
   * Update the caption, schedule, or recycle plan of a scheduled post. Overwrites the supplied
   * fields; a new time changes when the post publishes. Retry-safe: a repeat call with the same
   * idempotency_key returns the original result.
   *
   * @returns Updated
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateScheduledPost(
    request: ScheduledPosts.UpdateScheduledPostRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ScheduledPostsResponseUpdateScheduledPost, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/scheduled-posts/{id}"),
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
        ],
        body: { kind: "json", value: request.body, schema: updateScheduledPostRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: scheduledPostsResponseUpdateScheduledPostInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace ScheduledPosts {
  export type CancelScheduledPostRequest = {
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
  };

  export const cancelScheduledPostRequestSchema: Schema<CancelScheduledPostRequest> = s.lazySchema(() =>
    s.object<CancelScheduledPostRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class CancelScheduledPostError extends ApiError {
    declare readonly payload: Declared<"errorEnvelope", ErrorEnvelope> | Undeclared;

    static readonly errors: ErrorDecoders<CancelScheduledPostError> = [
      { on: 404, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type CreateScheduledPostRequestParams = {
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
    body: CreateScheduledPostRequest;
  };

  export const createScheduledPostRequestParamsSchema: Schema<CreateScheduledPostRequestParams> =
    s.lazySchema(() =>
      s.object<CreateScheduledPostRequestParams>({
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        xAidellyWorkspaceId: s.optional(s.string()),
        body: createScheduledPostRequestSchema,
      }),
    );

  export class CreateScheduledPostError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduledPostError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 422, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type GetScheduledPostRequest = {
    id: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export class GetScheduledPostError extends ApiError {
    declare readonly payload: Declared<"errorEnvelope", ErrorEnvelope> | Undeclared;

    static readonly errors: ErrorDecoders<GetScheduledPostError> = [
      { on: 404, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListScheduledPostsRequest = {
    from?: Date;
    to?: Date;
    status?: PostStatus;
    platform?: Platform;
    /** Page size. Use `cursor` to page beyond this many results. @default 25 */
    limit?: number;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page.
     */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listScheduledPostsRequestSchema: Schema<ListScheduledPostsRequest> = s.lazySchema(() =>
    s.object<ListScheduledPostsRequest>({
      from: s.optional(s.dateTime()),
      to: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => postStatusSchema)),
      platform: s.optional(s.lazy(() => platformSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export type UpdateScheduledPostRequestParams = {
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
    body: UpdateScheduledPostRequest;
  };

  export const updateScheduledPostRequestParamsSchema: Schema<UpdateScheduledPostRequestParams> =
    s.lazySchema(() =>
      s.object<UpdateScheduledPostRequestParams>({
        id: s.string(),
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        xAidellyWorkspaceId: s.optional(s.string()),
        body: updateScheduledPostRequestSchema,
      }),
    );
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { bulkPostsEnvelopeSchema, type BulkPostsEnvelope } from "../models/bulk-posts-envelope.js";
import { commentEnvelopeSchema, type CommentEnvelope } from "../models/comment-envelope.js";
import { commentListEnvelopeSchema, type CommentListEnvelope } from "../models/comment-list-envelope.js";
import {
  createPostRequestInternalSchema,
  createPostRequestSchema,
  type CreatePostRequest,
} from "../models/create-post-request.js";
import {
  errorEnvelopeAidellyPublicPostsApiInternalSchema,
  type ErrorEnvelopeAidellyPublicPostsApi,
} from "../models/error-envelope-aidelly-public-posts-api.js";
import { granularitySchema, type Granularity } from "../models/granularity.js";
import { platformSchema, type Platform } from "../models/platform.js";
import { postEnvelopeInternalSchema, type PostEnvelope } from "../models/post-envelope.js";
import { postListEnvelopeSchema, type PostListEnvelope } from "../models/post-list-envelope.js";
import { postStatusSchema, type PostStatus } from "../models/post-status.js";
import {
  postsAnalyticsResponseSchema,
  type PostsAnalyticsResponse,
} from "../models/posts-analytics-response.js";
import {
  postsBulkRequestInternalSchema,
  postsBulkRequestSchema,
  type PostsBulkRequest,
} from "../models/posts-bulk-request.js";
import {
  postsCommentsRequestUpdatePostCommentInternalSchema,
  postsCommentsRequestUpdatePostCommentSchema,
  type PostsCommentsRequestUpdatePostComment,
} from "../models/posts-comments-request-update-post-comment.js";
import {
  postsCommentsRequestInternalSchema,
  postsCommentsRequestSchema,
  type PostsCommentsRequest,
} from "../models/posts-comments-request.js";
import {
  postsCommentsResponseSchema,
  type PostsCommentsResponse,
} from "../models/posts-comments-response.js";
import type { Servers } from "../servers.js";

/**
 * Post creation, scheduling, and management. Includes comments (discussions) for threaded
 * collaboration on post drafts. Requires `posts:read` or `posts:write`; comments additionally
 * require `comments:read` or `comments:write` scopes.
 */
export class Posts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create many posts in one call
   *
   * @remarks
   * Creates up to 50 posts in a single request. Each item takes the same shape as `POST /posts`.
   *
   * Returns `201` when every item was accepted and `207` when some failed. In both cases the body
   * carries a `results` array with one entry per input post, in request order, each with an `index`
   * and either the created post or an error — inspect it rather than assuming the whole batch
   * succeeded.
   *
   * As with `POST /posts`, acceptance is not delivery: poll `GET /posts/{id}` for each created
   * post.
   *
   * Limits: the rate limit is charged **per post, not per request**, so a 20-post batch costs 20
   * write units. This endpoint saves round trips, not quota. If the batch would exceed your daily
   * scheduling limit it is rejected with `429` before any post is created, so no partial run is
   * left behind.
   *
   * @returns Every post was accepted
   *
   * @throws {@link Posts.BulkCreatePostsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkCreatePosts(
    request: Posts.BulkCreatePostsRequest,
    options?: RequestOptions,
  ): ApiPromise<BulkPostsEnvelope, Posts.BulkCreatePostsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/bulk"),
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
        body: { kind: "json", value: request.body, schema: postsBulkRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: bulkPostsEnvelopeSchema },
        errorFactory: Posts.BulkCreatePostsError,
      },
      options,
    );
  }

  /**
   * Cancel a scheduled post
   *
   * @remarks
   * Cancel one post so it does not publish: its status becomes canceled and the record is kept.
   * Posts that are already completed, failed, or canceled are rejected with 409. Pending
   * auto-recycle entries for the post are left as they are; aidelly_cancel_scheduled_post also
   * cancels those. Retry-safe: a repeat call with the same idempotency_key returns the original
   * result.
   *
   * @returns Canceled
   *
   * @throws {@link Posts.CancelPostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelPost(
    request: Posts.CancelPostRequest,
    options?: RequestOptions,
  ): ApiPromise<PostEnvelope, Posts.CancelPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/{id}/cancel"),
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
        success: { kind: "json", schema: postEnvelopeInternalSchema },
        errorFactory: Posts.CancelPostError,
      },
      options,
    );
  }

  /**
   * Create post (immediate or scheduled)
   *
   * @remarks
   * Accepts a post for asynchronous immediate publishing or future scheduling. A `201` response
   * confirms queue acceptance, not delivery to the provider. Poll `GET /posts/{id}` and only treat
   * `status: completed` with a non-null `provider_post_id` as confirmed publication. When the
   * workspace has Team Approvals enabled (`require_member_approval` or designated approvers), gated
   * callers receive `mode: pending_approval` and the post is held with `approval_status: pending`
   * until an approver signs off via `POST /posts/approvals`.
   *
   * @returns Post accepted for asynchronous processing
   *
   * @throws {@link Posts.CreatePostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPost(
    request: Posts.CreatePostRequestParams,
    options?: RequestOptions,
  ): ApiPromise<PostEnvelope, Posts.CreatePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts"),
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
        body: { kind: "json", value: request.body, schema: createPostRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: postEnvelopeInternalSchema },
        errorFactory: Posts.CreatePostError,
      },
      options,
    );
  }

  /**
   * Create a comment on a post
   *
   * @remarks
   * Create a comment on a post. Text body is required; \@mention parsing is automatic. Replies
   * require parent_comment_id pointing to the root comment.
   *
   * @returns Comment created
   *
   * @throws {@link Posts.CreatePostCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPostComment(
    request: Posts.CreatePostCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<CommentEnvelope, Posts.CreatePostCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/{id}/comments"),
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
        body: { kind: "json", value: request.body, schema: postsCommentsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: commentEnvelopeSchema },
        errorFactory: Posts.CreatePostCommentError,
      },
      options,
    );
  }

  /**
   * Delete a comment
   *
   * @remarks
   * Soft delete a comment. Only the author or workspace owner can delete comments.
   *
   * @returns Comment deleted
   *
   * @throws {@link Posts.DeletePostCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePostComment(
    request: Posts.DeletePostCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<PostsCommentsResponse, Posts.DeletePostCommentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/posts/{id}/comments/{commentId}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "commentId", value: request.commentId, schema: s.string() },
        ],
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
        success: { kind: "json", schema: postsCommentsResponseSchema },
        errorFactory: Posts.DeletePostCommentError,
      },
      options,
    );
  }

  /**
   * Get post by id
   *
   * @remarks
   * Get one post by its UUID. Delivery is confirmed only when status is completed and
   * provider_post_id is non-null. A failed status includes error_code and error.
   *
   * @returns Post detail
   *
   * @throws {@link Posts.GetPostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPost(
    request: Posts.GetPostRequest,
    options?: RequestOptions,
  ): ApiPromise<PostEnvelope, Posts.GetPostError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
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
        success: { kind: "json", schema: postEnvelopeInternalSchema },
        errorFactory: Posts.GetPostError,
      },
      options,
    );
  }

  /**
   * Get post analytics
   *
   * @remarks
   * Retrieves analytics metrics for a post including views, impressions, likes, comments, shares,
   * and saves from the platform. Metrics are available only for published posts with a
   * provider_post_id.
   *
   * @returns Post analytics metrics
   *
   * @throws {@link Posts.GetPostAnalyticsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPostAnalytics(
    request: Posts.GetPostAnalyticsRequest,
    options?: RequestOptions,
  ): ApiPromise<PostsAnalyticsResponse, Posts.GetPostAnalyticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts/{id}/analytics"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          {
            name: "granularity",
            value: request.granularity,
            schema: s.optional(s.lazy(() => granularitySchema)),
          },
          { name: "from", value: request.from, schema: s.optional(s.dateTime()) },
          { name: "to", value: request.to, schema: s.optional(s.dateTime()) },
        ],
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
        success: { kind: "json", schema: postsAnalyticsResponseSchema },
        errorFactory: Posts.GetPostAnalyticsError,
      },
      options,
    );
  }

  /**
   * List post comments (discussions)
   *
   * @remarks
   * List comments on a post with cursor pagination. Comments are threaded; replies are returned
   * alongside root comments.
   *
   * @returns Comments list
   *
   * @throws {@link Posts.ListPostCommentsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPostComments(
    request: Posts.ListPostCommentsRequest,
    options?: RequestOptions,
  ): ApiPromise<CommentListEnvelope, Posts.ListPostCommentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts/{id}/comments"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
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
        success: { kind: "json", schema: commentListEnvelopeSchema },
        errorFactory: Posts.ListPostCommentsError,
      },
      options,
    );
  }

  /**
   * List posts
   *
   * @remarks
   * List posts with optional platform, status, and date-range filters.
   *
   * @returns Posts list
   *
   * @throws {@link Posts.ListPostsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPosts(
    request: Posts.ListPostsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PostListEnvelope, Posts.ListPostsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "platform", value: request.platform, schema: s.optional(s.lazy(() => platformSchema)) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => postStatusSchema)) },
          { name: "from", value: request.from, schema: s.optional(s.dateTime()) },
          { name: "to", value: request.to, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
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
        success: { kind: "json", schema: postListEnvelopeSchema },
        errorFactory: Posts.ListPostsError,
      },
      options,
    );
  }

  /**
   * Update mutable scheduled post fields
   *
   * @remarks
   * Update an existing mutable scheduled post by id. Supply changed content, scheduled_at,
   * timezone, or metadata in body. Overwrites those fields and re-enqueues publication unless
   * approval is required; completed posts cannot be edited. Returns the updated post. Retry-safe: a
   * repeat call with the same idempotency_key returns the original result.
   *
   * @returns Post response envelope
   *
   * @throws {@link Posts.UpdatePostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePost(
    request: Posts.UpdatePostRequest,
    options?: RequestOptions,
  ): ApiPromise<PostEnvelope, Posts.UpdatePostError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/posts/{id}"),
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
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: postEnvelopeInternalSchema },
        errorFactory: Posts.UpdatePostError,
      },
      options,
    );
  }

  /**
   * Update a comment
   *
   * @remarks
   * Edit a comment's text. Only the author can edit their own comments.
   *
   * @returns Comment updated
   *
   * @throws {@link Posts.UpdatePostCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePostComment(
    request: Posts.UpdatePostCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<CommentEnvelope, Posts.UpdatePostCommentError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/posts/{id}/comments/{commentId}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "commentId", value: request.commentId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() },
          {
            name: "x-aidelly-workspace-id",
            value: request.xAidellyWorkspaceId,
            schema: s.optional(s.string()),
          },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: postsCommentsRequestUpdatePostCommentInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: commentEnvelopeSchema },
        errorFactory: Posts.UpdatePostCommentError,
      },
      options,
    );
  }
}

export namespace Posts {
  export type BulkCreatePostsRequest = {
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
    body: PostsBulkRequest;
  };

  export const bulkCreatePostsRequestSchema: Schema<BulkCreatePostsRequest> = s.lazySchema(() =>
    s.object<BulkCreatePostsRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
      body: postsBulkRequestSchema,
    }),
  );

  export class BulkCreatePostsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkCreatePostsError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type CancelPostRequest = {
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

  export const cancelPostRequestSchema: Schema<CancelPostRequest> = s.lazySchema(() =>
    s.object<CancelPostRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
    }),
  );

  export class CancelPostError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi7", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelPostError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 409,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi7",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type CreatePostRequestParams = {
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
    body: CreatePostRequest;
  };

  export const createPostRequestParamsSchema: Schema<CreatePostRequestParams> = s.lazySchema(() =>
    s.object<CreatePostRequestParams>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
      body: createPostRequestSchema,
    }),
  );

  export class CreatePostError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi7", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePostError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 409,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 422,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi7",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type CreatePostCommentRequest = {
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
    body: PostsCommentsRequest;
  };

  export const createPostCommentRequestSchema: Schema<CreatePostCommentRequest> = s.lazySchema(() =>
    s.object<CreatePostCommentRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      body: postsCommentsRequestSchema,
    }),
  );

  export class CreatePostCommentError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePostCommentError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type DeletePostCommentRequest = {
    id: string;
    commentId: string;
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

  export const deletePostCommentRequestSchema: Schema<DeletePostCommentRequest> = s.lazySchema(() =>
    s.object<DeletePostCommentRequest>({
      id: s.string(),
      commentId: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class DeletePostCommentError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePostCommentError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type GetPostRequest = {
    id: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export class GetPostError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPostError> = [
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type GetPostAnalyticsRequest = {
    id: string;
    granularity?: Granularity;
    /** Start date for daily series (requires granularity=daily) */
    from?: Date;
    /** End date for daily series (requires granularity=daily) */
    to?: Date;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export class GetPostAnalyticsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPostAnalyticsError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type ListPostCommentsRequest = {
    id: string;
    /** Page size (1-100, default 50) @default 50 */
    limit?: number;
    /** Opaque cursor from a previous response's `next_cursor` */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listPostCommentsRequestSchema: Schema<ListPostCommentsRequest> = s.lazySchema(() =>
    s.object<ListPostCommentsRequest>({
      id: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class ListPostCommentsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPostCommentsError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type ListPostsRequest = {
    platform?: Platform;
    status?: PostStatus;
    from?: Date;
    to?: Date;
    /** Page size. Use `cursor` to page beyond this many results. @default 25 */
    limit?: number;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page.
     */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export const listPostsRequestSchema: Schema<ListPostsRequest> = s.lazySchema(() =>
    s.object<ListPostsRequest>({
      platform: s.optional(s.lazy(() => platformSchema)),
      status: s.optional(s.lazy(() => postStatusSchema)),
      from: s.optional(s.dateTime()),
      to: s.optional(s.dateTime()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
    }),
  );

  export class ListPostsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPostsError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type UpdatePostRequest = {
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
    body: Record<string, unknown>;
  };

  export const updatePostRequestSchema: Schema<UpdatePostRequest> = s.lazySchema(() =>
    s.object<UpdatePostRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
      body: s.record(s.string(), s.unknown()),
    }),
  );

  export class UpdatePostError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi7", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePostError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 409,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi7",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }

  export type UpdatePostCommentRequest = {
    id: string;
    commentId: string;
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
    body: PostsCommentsRequestUpdatePostComment;
  };

  export const updatePostCommentRequestSchema: Schema<UpdatePostCommentRequest> = s.lazySchema(() =>
    s.object<UpdatePostCommentRequest>({
      id: s.string(),
      commentId: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      body: postsCommentsRequestUpdatePostCommentSchema,
    }),
  );

  export class UpdatePostCommentError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelopeAidellyPublicPostsApi", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi2", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi3", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi4", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi5", ErrorEnvelopeAidellyPublicPostsApi>
      | Declared<"errorEnvelopeAidellyPublicPostsApi6", ErrorEnvelopeAidellyPublicPostsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePostCommentError> = [
      {
        on: 400,
        kind: "errorEnvelopeAidellyPublicPostsApi",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 401,
        kind: "errorEnvelopeAidellyPublicPostsApi2",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 403,
        kind: "errorEnvelopeAidellyPublicPostsApi3",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 404,
        kind: "errorEnvelopeAidellyPublicPostsApi4",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 429,
        kind: "errorEnvelopeAidellyPublicPostsApi5",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
      {
        on: 500,
        kind: "errorEnvelopeAidellyPublicPostsApi6",
        decode: { kind: "json", schema: errorEnvelopeAidellyPublicPostsApiInternalSchema },
      },
    ];
  }
}

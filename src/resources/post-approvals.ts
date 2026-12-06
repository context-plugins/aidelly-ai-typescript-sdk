import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  postApprovalActionRequestSchema,
  type PostApprovalActionRequest,
} from "../models/post-approval-action-request.js";
import {
  postsApprovalsEventsResponseSchema,
  type PostsApprovalsEventsResponse,
} from "../models/posts-approvals-events-response.js";
import {
  postsApprovalsResponseActionPostApprovalSchema,
  type PostsApprovalsResponseActionPostApproval,
} from "../models/posts-approvals-response-action-post-approval.js";
import {
  postsApprovalsResponseSchema,
  type PostsApprovalsResponse,
} from "../models/posts-approvals-response.js";
import type { Servers } from "../servers.js";

/**
 * Team Approvals queue and audit events (#788). List pending posts, approve or reject them, and
 * read the audit trail. Requires `approvals:read` / `approvals:write`.
 */
export class PostApprovals {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Approve or reject a pending post
   *
   * @remarks
   * Owner / admin / designated approver only. `action` is `approve` or `reject`; `comment` is
   * optional for both. Bulk variants accept `post_ids` (array) for queue-clearing. Rejecting
   * returns the post to its author as an editable draft: `approval_status` becomes `rejected` with
   * the comment as `rejection_reason`, the post keeps its schedule but never publishes until it is
   * resubmitted and approved. (Before October 2026 a rejected post was also canceled.)
   *
   * @returns Action recorded
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  actionPostApproval(
    request: PostApprovals.ActionPostApprovalRequest,
    options?: RequestOptions,
  ): ApiPromise<PostsApprovalsResponseActionPostApproval, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/approvals"),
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
        body: { kind: "json", value: request.body, schema: postApprovalActionRequestSchema },
      },
      {
        success: { kind: "json", schema: postsApprovalsResponseActionPostApprovalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List posts pending approval for the current workspace
   *
   * @remarks
   * Returns posts with `approval_status = pending` plus the viewer's role + canReview flag so the
   * caller can render approve/reject controls only when appropriate.
   *
   * @returns Pending approvals
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPendingApprovals(
    request: PostApprovals.ListPendingApprovalsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PostsApprovalsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts/approvals"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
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
        success: { kind: "json", schema: postsApprovalsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Read the approval audit trail for a post
   *
   * @remarks
   * Returns the `post_approval_events` rows (`submitted`, `approved`, `rejected`,
   * `returned_to_draft`, `commented`) for one post, oldest first.
   *
   * @returns Approval event timeline
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPostApprovalEvents(
    request: PostApprovals.ListPostApprovalEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<PostsApprovalsEventsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts/approvals/{id}/events"),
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
        success: { kind: "json", schema: postsApprovalsEventsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace PostApprovals {
  export type ActionPostApprovalRequest = {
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
    body: PostApprovalActionRequest;
  };

  export const actionPostApprovalRequestSchema: Schema<ActionPostApprovalRequest> = s.lazySchema(() =>
    s.object<ActionPostApprovalRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      body: postApprovalActionRequestSchema,
    }),
  );

  export type ListPendingApprovalsRequest = {
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export type ListPostApprovalEventsRequest = {
    id: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };
}

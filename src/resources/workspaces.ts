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
  agencyOverviewResponseSchema,
  type AgencyOverviewResponse,
} from "../models/agency-overview-response.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import { workspacesEnvelopeSchema, type WorkspacesEnvelope } from "../models/workspaces-envelope.js";
import {
  workspacesInvitationsRequestRevokeWorkspaceInvitationSchema,
  type WorkspacesInvitationsRequestRevokeWorkspaceInvitation,
} from "../models/workspaces-invitations-request-revoke-workspace-invitation.js";
import {
  workspacesInvitationsRequestInternalSchema,
  workspacesInvitationsRequestSchema,
  type WorkspacesInvitationsRequest,
} from "../models/workspaces-invitations-request.js";
import {
  workspacesInvitationsResponseRevokeWorkspaceInvitationSchema,
  type WorkspacesInvitationsResponseRevokeWorkspaceInvitation,
} from "../models/workspaces-invitations-response-revoke-workspace-invitation.js";
import {
  workspacesInvitationsResponseInternalSchema,
  type WorkspacesInvitationsResponse,
} from "../models/workspaces-invitations-response.js";
import {
  workspacesMembersRequestSchema,
  type WorkspacesMembersRequest,
} from "../models/workspaces-members-request.js";
import {
  workspacesMembersResponseRemoveWorkspaceMemberSchema,
  type WorkspacesMembersResponseRemoveWorkspaceMember,
} from "../models/workspaces-members-response-remove-workspace-member.js";
import {
  workspacesMembersResponseUpdateWorkspaceMemberSchema,
  type WorkspacesMembersResponseUpdateWorkspaceMember,
} from "../models/workspaces-members-response-update-workspace-member.js";
import {
  workspacesMembersResponseInternalSchema,
  type WorkspacesMembersResponse,
} from "../models/workspaces-members-response.js";
import {
  workspacesRequestUpdateWorkspaceInternalSchema,
  workspacesRequestUpdateWorkspaceSchema,
  type WorkspacesRequestUpdateWorkspace,
} from "../models/workspaces-request-update-workspace.js";
import {
  workspacesRequestInternalSchema,
  workspacesRequestSchema,
  type WorkspacesRequest,
} from "../models/workspaces-request.js";
import {
  workspacesResponseDeleteWorkspaceSchema,
  type WorkspacesResponseDeleteWorkspace,
} from "../models/workspaces-response-delete-workspace.js";
import {
  workspacesResponseGetWorkspaceSchema,
  type WorkspacesResponseGetWorkspace,
} from "../models/workspaces-response-get-workspace.js";
import {
  workspacesResponseUpdateWorkspaceSchema,
  type WorkspacesResponseUpdateWorkspace,
} from "../models/workspaces-response-update-workspace.js";
import { workspacesResponseSchema, type WorkspacesResponse } from "../models/workspaces-response.js";
import type { Servers } from "../servers.js";

export class Workspaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a workspace
   *
   * @remarks
   * Create a new workspace owned by the API key owner. Retry-safe: a repeat call with the same
   * idempotency_key returns the original result.
   *
   * @returns Workspace created
   *
   * @throws {@link Workspaces.CreateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWorkspace(
    request: Workspaces.CreateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesResponse, Workspaces.CreateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspacesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: workspacesResponseSchema },
        errorFactory: Workspaces.CreateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Delete a workspace
   *
   * @remarks
   * Soft-delete a workspace. confirm_name has to match the workspace name exactly. Retry-safe: a
   * repeat call with the same idempotency_key returns the original result.
   *
   * @returns Workspace deleted
   *
   * @throws {@link Workspaces.DeleteWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWorkspace(
    request: Workspaces.DeleteWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesResponseDeleteWorkspace, Workspaces.DeleteWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [
          { name: "confirm_name", value: request.confirmName, schema: s.string() },
          { name: "reason", value: request.reason, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspacesResponseDeleteWorkspaceSchema },
        errorFactory: Workspaces.DeleteWorkspaceError,
      },
      options,
    );
  }

  /**
   * Get cross-workspace agency metrics
   *
   * @remarks
   * Returns aggregated metrics across every workspace the caller may see — the same data as the
   * in-app agency Command Center: today's queue (with the next upcoming post), failures from the
   * last 24 hours (with error codes and timestamps), pending approvals (content + team), inbox
   * backlog split into comments and DMs, and credit burn for the current UTC calendar month.
   *
   * Eligibility matches the dashboard: Agency-plan owners see their owned workspaces; workspace
   * admins qualify only when they administer more than one workspace under an Agency-plan owner.
   * Other callers get 403. Requires a workspace-UNSCOPED API key (400 otherwise).
   *
   * @returns Agency metrics overview
   *
   * @throws {@link Workspaces.GetAgencyOverviewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgencyOverview(
    request: Workspaces.GetAgencyOverviewRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AgencyOverviewResponse, Workspaces.GetAgencyOverviewError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/agency/overview"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [{ name: "tz", value: request.tz, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: agencyOverviewResponseSchema },
        errorFactory: Workspaces.GetAgencyOverviewError,
      },
      options,
    );
  }

  /**
   * Get a workspace
   *
   * @remarks
   * Read one workspace the API key can access. Read-only.
   *
   * @returns Workspace details
   *
   * @throws {@link Workspaces.GetWorkspaceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkspace(
    request: Workspaces.GetWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesResponseGetWorkspace, Workspaces.GetWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspacesResponseGetWorkspaceSchema },
        errorFactory: Workspaces.GetWorkspaceError,
      },
      options,
    );
  }

  /**
   * Invite a workspace member
   *
   * @remarks
   * Invite a member or client to a workspace. Returns the invitation URL and, by default, emails
   * the invitation to the invitee; send_email=false creates the invitation without sending the
   * email. Retry-safe: a repeat call with the same idempotency_key returns the original result.
   *
   * @returns Invitation created
   *
   * @throws {@link Workspaces.InviteWorkspaceMemberError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  inviteWorkspaceMember(
    request: Workspaces.InviteWorkspaceMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesInvitationsResponse, Workspaces.InviteWorkspaceMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/invitations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspacesInvitationsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: workspacesInvitationsResponseInternalSchema },
        errorFactory: Workspaces.InviteWorkspaceMemberError,
      },
      options,
    );
  }

  /**
   * List workspace members
   *
   * @remarks
   * List a workspace's active members and pending invitations. Read-only.
   *
   * @returns Workspace team roster
   *
   * @throws {@link Workspaces.ListWorkspaceMembersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWorkspaceMembers(
    request: Workspaces.ListWorkspaceMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesMembersResponse, Workspaces.ListWorkspaceMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/members"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspacesMembersResponseInternalSchema },
        errorFactory: Workspaces.ListWorkspaceMembersError,
      },
      options,
    );
  }

  /**
   * List accessible workspaces
   *
   * @remarks
   * Returns workspace IDs available to this API key.
   *
   * Use the returned `id` as `x-aidelly-workspace-id` or MCP `workspace_id` before creating posts
   * when the account has multiple workspaces.
   *
   * @returns Workspace list
   *
   * @throws {@link Workspaces.ListWorkspacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWorkspaces(options?: RequestOptions): ApiPromise<WorkspacesEnvelope, Workspaces.ListWorkspacesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspacesEnvelopeSchema },
        errorFactory: Workspaces.ListWorkspacesError,
      },
      options,
    );
  }

  /**
   * Remove a workspace member
   *
   * @remarks
   * Remove a member from a workspace, ending their access to it. Retry-safe: a repeat call with the
   * same idempotency_key returns the original result.
   *
   * @returns Member removed
   *
   * @throws {@link Workspaces.RemoveWorkspaceMemberError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeWorkspaceMember(
    request: Workspaces.RemoveWorkspaceMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesMembersResponseRemoveWorkspaceMember, Workspaces.RemoveWorkspaceMemberError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/members"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [{ name: "user_id", value: request.userId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspacesMembersResponseRemoveWorkspaceMemberSchema },
        errorFactory: Workspaces.RemoveWorkspaceMemberError,
      },
      options,
    );
  }

  /**
   * Revoke a workspace invitation
   *
   * @remarks
   * Revoke a pending workspace invitation so it can no longer be accepted. Retry-safe: a repeat
   * call with the same idempotency_key returns the original result.
   *
   * @returns Invitation revoked
   *
   * @throws {@link Workspaces.RevokeWorkspaceInvitationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeWorkspaceInvitation(
    request: Workspaces.RevokeWorkspaceInvitationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    WorkspacesInvitationsResponseRevokeWorkspaceInvitation,
    Workspaces.RevokeWorkspaceInvitationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/invitations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: workspacesInvitationsRequestRevokeWorkspaceInvitationSchema,
        },
      },
      {
        success: { kind: "json", schema: workspacesInvitationsResponseRevokeWorkspaceInvitationSchema },
        errorFactory: Workspaces.RevokeWorkspaceInvitationError,
      },
      options,
    );
  }

  /**
   * Update a workspace
   *
   * @remarks
   * Update a workspace's name, archive state, kind, or mode. Retry-safe: a repeat call with the
   * same idempotency_key returns the original result.
   *
   * @returns Workspace updated
   *
   * @throws {@link Workspaces.UpdateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWorkspace(
    request: Workspaces.UpdateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesResponseUpdateWorkspace, Workspaces.UpdateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspacesRequestUpdateWorkspaceInternalSchema },
      },
      {
        success: { kind: "json", schema: workspacesResponseUpdateWorkspaceSchema },
        errorFactory: Workspaces.UpdateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Update a workspace member role
   *
   * @remarks
   * Change a workspace member's role, which changes what they can access. Retry-safe: a repeat call
   * with the same idempotency_key returns the original result.
   *
   * @returns Member role updated
   *
   * @throws {@link Workspaces.UpdateWorkspaceMemberError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWorkspaceMember(
    request: Workspaces.UpdateWorkspaceMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesMembersResponseUpdateWorkspaceMember, Workspaces.UpdateWorkspaceMemberError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/members"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspacesMembersRequestSchema },
      },
      {
        success: { kind: "json", schema: workspacesMembersResponseUpdateWorkspaceMemberSchema },
        errorFactory: Workspaces.UpdateWorkspaceMemberError,
      },
      options,
    );
  }
}

export namespace Workspaces {
  export type CreateWorkspaceRequest = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: WorkspacesRequest;
  };

  export const createWorkspaceRequestSchema: Schema<CreateWorkspaceRequest> = s.lazySchema(() =>
    s.object<CreateWorkspaceRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: workspacesRequestSchema,
    }),
  );

  export class CreateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type DeleteWorkspaceRequest = {
    workspaceId: string;
    confirmName: string;
    reason?: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
  };

  export const deleteWorkspaceRequestSchema: Schema<DeleteWorkspaceRequest> = s.lazySchema(() =>
    s.object<DeleteWorkspaceRequest>({
      workspaceId: s.string(),
      confirmName: s.string(),
      reason: s.optional(s.string().check(s.maxLength(500))),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
    }),
  );

  export class DeleteWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type GetAgencyOverviewRequest = {
    /** IANA timezone for day boundary calculation (e.g., America/New_York). Defaults to UTC. */
    tz?: string;
  };

  export class GetAgencyOverviewError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgencyOverviewError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type GetWorkspaceRequest = {
    workspaceId: string;
  };

  export class GetWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkspaceError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type InviteWorkspaceMemberRequest = {
    workspaceId: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: WorkspacesInvitationsRequest;
  };

  export const inviteWorkspaceMemberRequestSchema: Schema<InviteWorkspaceMemberRequest> = s.lazySchema(() =>
    s.object<InviteWorkspaceMemberRequest>({
      workspaceId: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: workspacesInvitationsRequestSchema,
    }),
  );

  export class InviteWorkspaceMemberError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<InviteWorkspaceMemberError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListWorkspaceMembersRequest = {
    workspaceId: string;
  };

  export class ListWorkspaceMembersError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkspaceMembersError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export class ListWorkspacesError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkspacesError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type RemoveWorkspaceMemberRequest = {
    workspaceId: string;
    userId: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
  };

  export const removeWorkspaceMemberRequestSchema: Schema<RemoveWorkspaceMemberRequest> = s.lazySchema(() =>
    s.object<RemoveWorkspaceMemberRequest>({
      workspaceId: s.string(),
      userId: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
    }),
  );

  export class RemoveWorkspaceMemberError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveWorkspaceMemberError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope7", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type RevokeWorkspaceInvitationRequest = {
    workspaceId: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: WorkspacesInvitationsRequestRevokeWorkspaceInvitation;
  };

  export const revokeWorkspaceInvitationRequestSchema: Schema<RevokeWorkspaceInvitationRequest> =
    s.lazySchema(() =>
      s.object<RevokeWorkspaceInvitationRequest>({
        workspaceId: s.string(),
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        body: workspacesInvitationsRequestRevokeWorkspaceInvitationSchema,
      }),
    );

  export class RevokeWorkspaceInvitationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeWorkspaceInvitationError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type UpdateWorkspaceRequest = {
    workspaceId: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: WorkspacesRequestUpdateWorkspace;
  };

  export const updateWorkspaceRequestSchema: Schema<UpdateWorkspaceRequest> = s.lazySchema(() =>
    s.object<UpdateWorkspaceRequest>({
      workspaceId: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: workspacesRequestUpdateWorkspaceSchema,
    }),
  );

  export class UpdateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type UpdateWorkspaceMemberRequest = {
    workspaceId: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: WorkspacesMembersRequest;
  };

  export const updateWorkspaceMemberRequestSchema: Schema<UpdateWorkspaceMemberRequest> = s.lazySchema(() =>
    s.object<UpdateWorkspaceMemberRequest>({
      workspaceId: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: workspacesMembersRequestSchema,
    }),
  );

  export class UpdateWorkspaceMemberError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceMemberError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope7", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

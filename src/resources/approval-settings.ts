import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  workspacesApprovalSettingsRequestSchema,
  type WorkspacesApprovalSettingsRequest,
} from "../models/workspaces-approval-settings-request.js";
import {
  workspacesApprovalSettingsResponseUpdateApprovalSettingsSchema,
  type WorkspacesApprovalSettingsResponseUpdateApprovalSettings,
} from "../models/workspaces-approval-settings-response-update-approval-settings.js";
import {
  workspacesApprovalSettingsResponseSchema,
  type WorkspacesApprovalSettingsResponse,
} from "../models/workspaces-approval-settings-response.js";
import type { Servers } from "../servers.js";

/**
 * Workspace approval gate settings — the "require member approval" toggle that drives the Team
 * Approvals queue. Public API preview.
 */
export class ApprovalSettings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get the workspace's approval settings
   *
   * @remarks
   * Read the workspace's approval settings for member submissions and owner review. Read-only.
   *
   * @returns Current settings
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApprovalSettings(
    request: ApprovalSettings.GetApprovalSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesApprovalSettingsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/approval-settings"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspacesApprovalSettingsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update the workspace's approval settings
   *
   * @remarks
   * Public API preview. Workspace settings editors may update team approval fields. Only the
   * workspace owner may update `requireOwnerReview`.
   *
   * @returns Updated
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApprovalSettings(
    request: ApprovalSettings.UpdateApprovalSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspacesApprovalSettingsResponseUpdateApprovalSettings, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/approval-settings"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspacesApprovalSettingsRequestSchema },
      },
      {
        success: { kind: "json", schema: workspacesApprovalSettingsResponseUpdateApprovalSettingsSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace ApprovalSettings {
  export type GetApprovalSettingsRequest = {
    workspaceId: string;
  };

  export type UpdateApprovalSettingsRequest = {
    workspaceId: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: WorkspacesApprovalSettingsRequest;
  };

  export const updateApprovalSettingsRequestSchema: Schema<UpdateApprovalSettingsRequest> = s.lazySchema(() =>
    s.object<UpdateApprovalSettingsRequest>({
      workspaceId: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: workspacesApprovalSettingsRequestSchema,
    }),
  );
}

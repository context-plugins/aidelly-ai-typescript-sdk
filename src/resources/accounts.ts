import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { accountsEnvelopeSchema, type AccountsEnvelope } from "../models/accounts-envelope.js";
import {
  accountsPinterestBoardsResponseSchema,
  type AccountsPinterestBoardsResponse,
} from "../models/accounts-pinterest-boards-response.js";
import {
  connectionAttemptsResponseSchema,
  type ConnectionAttemptsResponse,
} from "../models/connection-attempts-response.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import { outcomeSchema, type Outcome } from "../models/outcome.js";
import type { Servers } from "../servers.js";

export class Accounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List postable accounts
   *
   * @remarks
   * Returns a flat list of every postable account the authenticated user has connected, including
   * sub-accounts such as Facebook Pages, Instagram Business accounts, and LinkedIn company pages.
   *
   * Use the `id` field from each account as the `account_id` when creating a post to target that
   * specific account. If `account_id` is omitted from a post request, the default account for that
   * platform is used.
   *
   * **Account types returned per platform:**
   * - **facebook** — one entry per Facebook Page (`account_type: page`)
   * - **instagram** — one entry per Instagram Business account (`account_type: business`)
   * - **linkedin** — one entry for the personal profile (`account_type: personal`) + one per
   *   company page (`account_type: company`)
   * - **google_business** — one entry per Google Business Profile location (`account_type:
   *   location`); the `id` is the full `accounts/{accountId}/locations/{locationId}` resource name
   * - **bluesky / threads / pinterest / tiktok / twitter / youtube / mastodon** — one entry per
   *   connection (`account_type: personal`). For `mastodon`, `instance_url` identifies the
   *   federated instance the account lives on.
   *
   * @returns Accounts list
   *
   * @throws {@link Accounts.ListAccountsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccounts(
    request: Accounts.ListAccountsRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountsEnvelope, Accounts.ListAccountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accounts"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [
          { name: "x-aidelly-workspace-id", value: request.xAidellyWorkspaceId, schema: s.string() },
          { name: "x-aidelly-brand-id", value: request.xAidellyBrandId, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountsEnvelopeSchema },
        errorFactory: Accounts.ListAccountsError,
      },
      options,
    );
  }

  /**
   * List social-connect attempts
   *
   * @remarks
   * Returns recent social-connect (OAuth) attempts recorded for the workspace, newest first —
   * including the ones that FAILED. Use it to see why a client's "Connect account" flow did not
   * produce a connection.
   *
   * Each attempt records the platform, who initiated it, whether it succeeded, and the provider or
   * Aidelly error code when it did not.
   *
   * **Visibility:** a key belonging to the workspace's billing owner sees every attempt in the
   * workspace. Any other member's key sees only the attempts that member initiated.
   *
   * Attempts are best-effort telemetry: they are recorded outside the connect flow and are never
   * used to decide whether a connection exists. Query `/accounts` for the authoritative list of
   * connected accounts.
   *
   * @returns Connection attempt list
   *
   * @throws {@link Accounts.ListConnectionAttemptsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConnectionAttempts(
    request: Accounts.ListConnectionAttemptsRequest,
    options?: RequestOptions,
  ): ApiPromise<ConnectionAttemptsResponse, Accounts.ListConnectionAttemptsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/connection-attempts"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "outcome", value: request.outcome, schema: s.optional(s.lazy(() => outcomeSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "x-aidelly-workspace-id", value: request.xAidellyWorkspaceId, schema: s.string() },
          { name: "x-aidelly-brand-id", value: request.xAidellyBrandId, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: connectionAttemptsResponseSchema },
        errorFactory: Accounts.ListConnectionAttemptsError,
      },
      options,
    );
  }

  /**
   * List Pinterest boards
   *
   * @remarks
   * Returns sanitized boards from the active Pinterest connection. Use a returned board `id` as
   * `content.platform_specific.board_id` when creating a Pinterest post. When `board_id` is omitted
   * on create, Aidelly may also use a board saved on the connected account or workspace/user
   * posting defaults (see Pinterest `platform_specific`).
   *
   * @returns Pinterest board list
   *
   * @throws {@link Accounts.ListPinterestBoardsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPinterestBoards(
    request: Accounts.ListPinterestBoardsRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountsPinterestBoardsResponse, Accounts.ListPinterestBoardsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accounts/pinterest/boards"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
          { name: "bookmark", value: request.bookmark, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "x-aidelly-workspace-id", value: request.xAidellyWorkspaceId, schema: s.string() },
          { name: "x-aidelly-brand-id", value: request.xAidellyBrandId, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountsPinterestBoardsResponseSchema },
        errorFactory: Accounts.ListPinterestBoardsError,
      },
      options,
    );
  }
}

export namespace Accounts {
  export type ListAccountsRequest = {
    /** Workspace ID (required for listing postable accounts). */
    xAidellyWorkspaceId: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export class ListAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountsError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListConnectionAttemptsRequest = {
    /** Maximum attempts to return (newest first). @default 50 */
    limit?: number;
    /** Return only attempts with this outcome. */
    outcome?: Outcome;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page. When both `cursor` and
     * offset-style parameters are sent, the cursor wins.
     */
    cursor?: string;
    /** Workspace ID (required for listing connection attempts). */
    xAidellyWorkspaceId: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export const listConnectionAttemptsRequestSchema: Schema<ListConnectionAttemptsRequest> = s.lazySchema(() =>
    s.object<ListConnectionAttemptsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      outcome: s.optional(s.lazy(() => outcomeSchema)),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.string(),
      xAidellyBrandId: s.optional(s.string()),
    }),
  );

  export class ListConnectionAttemptsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectionAttemptsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListPinterestBoardsRequest = {
    /** @default 50 */
    pageSize?: number;
    bookmark?: string;
    /** Workspace ID (required for listing Pinterest boards). */
    xAidellyWorkspaceId: string;
    /** Optional brand scope override for brand-compatible API keys. */
    xAidellyBrandId?: string;
  };

  export const listPinterestBoardsRequestSchema: Schema<ListPinterestBoardsRequest> = s.lazySchema(() =>
    s.object<ListPinterestBoardsRequest>({
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      bookmark: s.optional(s.string()),
      xAidellyWorkspaceId: s.string(),
      xAidellyBrandId: s.optional(s.string()),
    }),
  );

  export class ListPinterestBoardsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPinterestBoardsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

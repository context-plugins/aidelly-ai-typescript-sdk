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
  modeAidellyPublicReportLinksApiSchema,
  type ModeAidellyPublicReportLinksApi,
} from "../models/mode-aidelly-public-report-links-api.js";
import {
  reportLinksRequestInternalSchema,
  reportLinksRequestSchema,
  type ReportLinksRequest,
} from "../models/report-links-request.js";
import {
  reportLinksResponseCreateReportLinkInternalSchema,
  type ReportLinksResponseCreateReportLink,
} from "../models/report-links-response-create-report-link.js";
import {
  reportLinksResponseRevokeReportLinkSchema,
  type ReportLinksResponseRevokeReportLink,
} from "../models/report-links-response-revoke-report-link.js";
import {
  reportLinksResponseInternalSchema,
  type ReportLinksResponse,
} from "../models/report-links-response.js";
import type { Servers } from "../servers.js";

export class ReportLinks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a report share link
   *
   * @remarks
   * Creates a shareable link to a report. Live mode allows automatic updates and requires a cadence
   * (weekly or monthly). Snapshot mode is a static point-in-time link.
   *
   * @returns Report share link created
   *
   * @throws {@link ReportLinks.CreateReportLinkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReportLink(
    request: ReportLinks.CreateReportLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<ReportLinksResponseCreateReportLink, ReportLinks.CreateReportLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/report-links"),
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
        body: { kind: "json", value: request.body, schema: reportLinksRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: reportLinksResponseCreateReportLinkInternalSchema },
        errorFactory: ReportLinks.CreateReportLinkError,
      },
      options,
    );
  }

  /**
   * List report share links
   *
   * @remarks
   * Returns report share links in the workspace, optionally filtered by mode (snapshot or live).
   * The password hash is never returned, only a flag indicating if one is set.
   *
   * @returns Report share links list
   *
   * @throws {@link ReportLinks.ListReportLinksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listReportLinks(
    request: ReportLinks.ListReportLinksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ReportLinksResponse, ReportLinks.ListReportLinksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/report-links"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          {
            name: "mode",
            value: request.mode,
            schema: s.optional(s.lazy(() => modeAidellyPublicReportLinksApiSchema)),
          },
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
        success: { kind: "json", schema: reportLinksResponseInternalSchema },
        errorFactory: ReportLinks.ListReportLinksError,
      },
      options,
    );
  }

  /**
   * Revoke a report share link
   *
   * @remarks
   * Revokes a report share link, preventing further access via that URL.
   *
   * @returns Report share link revoked
   *
   * @throws {@link ReportLinks.RevokeReportLinkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeReportLink(
    request: ReportLinks.RevokeReportLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<ReportLinksResponseRevokeReportLink, ReportLinks.RevokeReportLinkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/report-links/{id}"),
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
        success: { kind: "json", schema: reportLinksResponseRevokeReportLinkSchema },
        errorFactory: ReportLinks.RevokeReportLinkError,
      },
      options,
    );
  }
}

export namespace ReportLinks {
  export type CreateReportLinkRequest = {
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
    body: ReportLinksRequest;
  };

  export const createReportLinkRequestSchema: Schema<CreateReportLinkRequest> = s.lazySchema(() =>
    s.object<CreateReportLinkRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      body: reportLinksRequestSchema,
    }),
  );

  export class CreateReportLinkError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateReportLinkError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope7", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListReportLinksRequest = {
    /** Filter by share link mode (snapshot or live) */
    mode?: ModeAidellyPublicReportLinksApi;
    /** Maximum number of report links to return @default 50 */
    limit?: number;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page. When both `cursor` and
     * offset-style parameters are sent, the cursor wins.
     */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listReportLinksRequestSchema: Schema<ListReportLinksRequest> = s.lazySchema(() =>
    s.object<ListReportLinksRequest>({
      mode: s.optional(s.lazy(() => modeAidellyPublicReportLinksApiSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class ListReportLinksError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReportLinksError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type RevokeReportLinkRequest = {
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

  export const revokeReportLinkRequestSchema: Schema<RevokeReportLinkRequest> = s.lazySchema(() =>
    s.object<RevokeReportLinkRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class RevokeReportLinkError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeReportLinkError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

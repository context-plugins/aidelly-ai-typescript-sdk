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
  clientReviewLinksRequestInternalSchema,
  clientReviewLinksRequestSchema,
  type ClientReviewLinksRequest,
} from "../models/client-review-links-request.js";
import {
  clientReviewLinksResponseCreateClientReviewLinkInternalSchema,
  type ClientReviewLinksResponseCreateClientReviewLink,
} from "../models/client-review-links-response-create-client-review-link.js";
import {
  clientReviewLinksResponseRevokeClientReviewLinkSchema,
  type ClientReviewLinksResponseRevokeClientReviewLink,
} from "../models/client-review-links-response-revoke-client-review-link.js";
import {
  clientReviewLinksResponseInternalSchema,
  type ClientReviewLinksResponse,
} from "../models/client-review-links-response.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import type { Servers } from "../servers.js";

/**
 * Client review portal links (#1347). Allow clients to review and provide feedback on posts before
 * publication, without requiring an Aidelly account.
 */
export class ClientReviewLinks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a client review link
   *
   * @remarks
   * Creates a new client review link for the workspace. The raw portal token is returned exactly
   * once in the response; it is never stored or listed again. Only the SHA-256 hash persists
   * server-side.
   *
   * @returns Client review link created
   *
   * @throws {@link ClientReviewLinks.CreateClientReviewLinkError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createClientReviewLink(
    request: ClientReviewLinks.CreateClientReviewLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ClientReviewLinksResponseCreateClientReviewLink,
    ClientReviewLinks.CreateClientReviewLinkError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/client-review-links"),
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
        body: { kind: "json", value: request.body, schema: clientReviewLinksRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: clientReviewLinksResponseCreateClientReviewLinkInternalSchema },
        errorFactory: ClientReviewLinks.CreateClientReviewLinkError,
      },
      options,
    );
  }

  /**
   * List client review links for the workspace
   *
   * @remarks
   * Returns all client review links in the workspace. The portal token hash is never returned; it
   * is only provided once at creation.
   *
   * @returns Client review links list
   *
   * @throws {@link ClientReviewLinks.ListClientReviewLinksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listClientReviewLinks(
    request: ClientReviewLinks.ListClientReviewLinksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ClientReviewLinksResponse, ClientReviewLinks.ListClientReviewLinksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/client-review-links"),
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
        success: { kind: "json", schema: clientReviewLinksResponseInternalSchema },
        errorFactory: ClientReviewLinks.ListClientReviewLinksError,
      },
      options,
    );
  }

  /**
   * Revoke a client review link
   *
   * @remarks
   * Revokes a client review link by setting its revoked_at timestamp and disabling it. Existing
   * portal access is immediately blocked.
   *
   * @returns Client review link revoked
   *
   * @throws {@link ClientReviewLinks.RevokeClientReviewLinkError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeClientReviewLink(
    request: ClientReviewLinks.RevokeClientReviewLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ClientReviewLinksResponseRevokeClientReviewLink,
    ClientReviewLinks.RevokeClientReviewLinkError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/client-review-links/{id}"),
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
        success: { kind: "json", schema: clientReviewLinksResponseRevokeClientReviewLinkSchema },
        errorFactory: ClientReviewLinks.RevokeClientReviewLinkError,
      },
      options,
    );
  }
}

export namespace ClientReviewLinks {
  export type CreateClientReviewLinkRequest = {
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
    body: ClientReviewLinksRequest;
  };

  export const createClientReviewLinkRequestSchema: Schema<CreateClientReviewLinkRequest> = s.lazySchema(() =>
    s.object<CreateClientReviewLinkRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      body: clientReviewLinksRequestSchema,
    }),
  );

  export class CreateClientReviewLinkError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateClientReviewLinkError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListClientReviewLinksRequest = {
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export class ListClientReviewLinksError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClientReviewLinksError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type RevokeClientReviewLinkRequest = {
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

  export const revokeClientReviewLinkRequestSchema: Schema<RevokeClientReviewLinkRequest> = s.lazySchema(() =>
    s.object<RevokeClientReviewLinkRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class RevokeClientReviewLinkError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeClientReviewLinkError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

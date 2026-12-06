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
  createIdeaRequestInternalSchema,
  createIdeaRequestSchema,
  type CreateIdeaRequest,
} from "../models/create-idea-request.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import { ideaEnvelopeInternalSchema, type IdeaEnvelope } from "../models/idea-envelope.js";
import { ideaListEnvelopeInternalSchema, type IdeaListEnvelope } from "../models/idea-list-envelope.js";
import type { Servers } from "../servers.js";

export class Ideas {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a new idea on the workspace's idea board
   *
   * @remarks
   * Creates a blank idea, or seeds one from a writing prompt or trending topic. When `initial_body`
   * (or `seed_topic`) is provided, that text is stored as the idea's first timeline entry so the
   * editor opens with something to build on.
   *
   * @returns Idea envelope
   *
   * @throws {@link Ideas.CreateIdeaError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIdea(
    request: Ideas.CreateIdeaRequestParams,
    options?: RequestOptions,
  ): ApiPromise<IdeaEnvelope, Ideas.CreateIdeaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ideas"),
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
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createIdeaRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: ideaEnvelopeInternalSchema },
        errorFactory: Ideas.CreateIdeaError,
      },
      options,
    );
  }

  /**
   * List ideas on the workspace's idea board
   *
   * @remarks
   * Returns the workspace's idea cards, freshest first (pinned cards first). Each card includes the
   * most recent entry preview, entry count, audio flag, and polish count. Requires a
   * workspace-scoped API key or the `X-Aidelly-Workspace-Id` header.
   *
   * @returns Idea list envelope
   *
   * @throws {@link Ideas.ListIdeasError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIdeas(
    request: Ideas.ListIdeasRequest = {},
    options?: RequestOptions,
  ): ApiPromise<IdeaListEnvelope, Ideas.ListIdeasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ideas"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          {
            name: "include_archived",
            value: request.includeArchived,
            schema: s.defaulted(s.boolean(), false),
          },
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
        success: { kind: "json", schema: ideaListEnvelopeInternalSchema },
        errorFactory: Ideas.ListIdeasError,
      },
      options,
    );
  }
}

export namespace Ideas {
  export type CreateIdeaRequestParams = {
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
    body?: CreateIdeaRequest;
  };

  export const createIdeaRequestParamsSchema: Schema<CreateIdeaRequestParams> = s.lazySchema(() =>
    s.object<CreateIdeaRequestParams>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      body: s.optional(s.lazy(() => createIdeaRequestSchema)),
    }),
  );

  export class CreateIdeaError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIdeaError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListIdeasRequest = {
    /** When `true`, archived ideas are included in the response. @default false */
    includeArchived?: boolean;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export class ListIdeasError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdeasError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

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
  creatorsRequestInternalSchema,
  creatorsRequestSchema,
  type CreatorsRequest,
} from "../models/creators-request.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import { genericListResponseSchema, type GenericListResponse } from "../models/generic-list-response.js";
import { genericResponseSchema, type GenericResponse } from "../models/generic-response.js";
import {
  platformAidellyPublicCreatorsApiSchema,
  type PlatformAidellyPublicCreatorsApi,
} from "../models/platform-aidelly-public-creators-api.js";
import type { Servers } from "../servers.js";

export class Creators {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Register a creator handle to track
   *
   * @remarks
   * Registers a creator handle on a specific platform. Initial ingest kicks off asynchronously; the
   * row returns immediately with `status: pending`.
   *
   * @returns Generic success envelope. Used by endpoints whose response shape is defined by the
   * route description rather than a top-level schema.
   *
   * @throws {@link Creators.AddCreatorError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addCreator(
    request: Creators.AddCreatorRequest,
    options?: RequestOptions,
  ): ApiPromise<GenericResponse, Creators.AddCreatorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/creators"),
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
        body: { kind: "json", value: request.body, schema: creatorsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: genericResponseSchema },
        errorFactory: Creators.AddCreatorError,
      },
      options,
    );
  }

  /**
   * List tracked creators
   *
   * @remarks
   * List tracked creator handles for the workspace.
   *
   * @returns Generic list envelope. Used by list endpoints whose item shape is described in the
   * endpoint summary rather than a top-level schema.
   *
   * @throws {@link Creators.ListCreatorsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCreators(
    request: Creators.ListCreatorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GenericListResponse, Creators.ListCreatorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/creators"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          {
            name: "include_archived",
            value: request.includeArchived,
            schema: s.defaulted(s.boolean(), false),
          },
          {
            name: "platform",
            value: request.platform,
            schema: s.optional(s.lazy(() => platformAidellyPublicCreatorsApiSchema)),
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
        success: { kind: "json", schema: genericListResponseSchema },
        errorFactory: Creators.ListCreatorsError,
      },
      options,
    );
  }
}

export namespace Creators {
  export type AddCreatorRequest = {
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
    body: CreatorsRequest;
  };

  export const addCreatorRequestSchema: Schema<AddCreatorRequest> = s.lazySchema(() =>
    s.object<AddCreatorRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      body: creatorsRequestSchema,
    }),
  );

  export class AddCreatorError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddCreatorError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListCreatorsRequest = {
    /** @default false */
    includeArchived?: boolean;
    platform?: PlatformAidellyPublicCreatorsApi;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export class ListCreatorsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCreatorsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

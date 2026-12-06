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
  mediaDirectUploadEnvelopeInternalSchema,
  type MediaDirectUploadEnvelope,
} from "../models/media-direct-upload-envelope.js";
import {
  mediaDirectUploadRequestInternalSchema,
  mediaDirectUploadRequestSchema,
  type MediaDirectUploadRequest,
} from "../models/media-direct-upload-request.js";
import {
  mediaUploadEnvelopeInternalSchema,
  type MediaUploadEnvelope,
} from "../models/media-upload-envelope.js";
import {
  mediaUploadUrlRequestInternalSchema,
  mediaUploadUrlRequestSchema,
  type MediaUploadUrlRequest,
} from "../models/media-upload-url-request.js";
import type { Servers } from "../servers.js";

export class Media {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create signed media upload URL
   *
   * @remarks
   * Create a media record and a signed Supabase Storage URL that the client uploads raw bytes to
   * with an HTTP PUT. Works only for clients with direct network access to Supabase storage, such
   * as Claude Code or a local CLI. Browser-sandboxed chat clients (ChatGPT, Claude.ai) block that
   * network egress, so the hosted server hides this tool from them; aidelly_upload_media uploads
   * server-side instead. Retry-safe: a repeat call with the same idempotency_key returns the
   * original result.
   *
   * @returns Signed upload URL created
   *
   * @throws {@link Media.CreateMediaUploadUrlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMediaUploadUrl(
    request: Media.CreateMediaUploadUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<MediaUploadEnvelope, Media.CreateMediaUploadUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/media/upload-url"),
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
        body: { kind: "json", value: request.body, schema: mediaUploadUrlRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: mediaUploadEnvelopeInternalSchema },
        errorFactory: Media.CreateMediaUploadUrlError,
      },
      options,
    );
  }

  /**
   * Upload media bytes in one step
   *
   * @remarks
   * Stores media server-side for MCP clients that cannot PUT bytes to a signed upload URL (for
   * example ChatGPT Apps). Provide exactly one of `file_base64`, `data_url`, or `source_url`.
   * Returns `media_id` and `read_url` for post creation.
   *
   * @returns Media uploaded and ready for post creation
   *
   * @throws {@link Media.UploadMediaError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  uploadMedia(
    request: Media.UploadMediaRequest,
    options?: RequestOptions,
  ): ApiPromise<MediaDirectUploadEnvelope, Media.UploadMediaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/media/upload"),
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
        body: { kind: "json", value: request.body, schema: mediaDirectUploadRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: mediaDirectUploadEnvelopeInternalSchema },
        errorFactory: Media.UploadMediaError,
      },
      options,
    );
  }
}

export namespace Media {
  export type CreateMediaUploadUrlRequest = {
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
    body: MediaUploadUrlRequest;
  };

  export const createMediaUploadUrlRequestSchema: Schema<CreateMediaUploadUrlRequest> = s.lazySchema(() =>
    s.object<CreateMediaUploadUrlRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
      body: mediaUploadUrlRequestSchema,
    }),
  );

  export class CreateMediaUploadUrlError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMediaUploadUrlError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type UploadMediaRequest = {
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
    body: MediaDirectUploadRequest;
  };

  export const uploadMediaRequestSchema: Schema<UploadMediaRequest> = s.lazySchema(() =>
    s.object<UploadMediaRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
      xAidellyBrandId: s.optional(s.string()),
      body: mediaDirectUploadRequestSchema,
    }),
  );

  export class UploadMediaError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<UploadMediaError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

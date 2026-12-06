import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  destinationPresetsPreviewRequestInternalSchema,
  destinationPresetsPreviewRequestSchema,
  type DestinationPresetsPreviewRequest,
} from "../models/destination-presets-preview-request.js";
import {
  destinationPresetsPreviewResponseSchema,
  type DestinationPresetsPreviewResponse,
} from "../models/destination-presets-preview-response.js";
import {
  destinationPresetsRequestInternalSchema,
  destinationPresetsRequestSchema,
  type DestinationPresetsRequest,
} from "../models/destination-presets-request.js";
import {
  destinationPresetsResponseCreateDestinationPresetSchema,
  type DestinationPresetsResponseCreateDestinationPreset,
} from "../models/destination-presets-response-create-destination-preset.js";
import {
  destinationPresetsResponseSchema,
  type DestinationPresetsResponse,
} from "../models/destination-presets-response.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import type { Servers } from "../servers.js";

/**
 * Multi-channel posting presets (#1351). Fan one post out to multiple accounts/platforms with
 * per-channel customization.
 */
export class DestinationPresets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a destination preset
   *
   * @remarks
   * Creates a preset that applies per-channel transformations (caption templates, hashtag swaps,
   * UTM parameters, media offsets) when a post is published to multiple accounts. Plan-gated by the
   * workspace's subscription tier.
   *
   * @returns Destination preset created
   *
   * @throws {@link DestinationPresets.CreateDestinationPresetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDestinationPreset(
    request: DestinationPresets.CreateDestinationPresetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DestinationPresetsResponseCreateDestinationPreset,
    DestinationPresets.CreateDestinationPresetError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/destination-presets"),
        auth: this.#auth.bearerAuth,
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
        body: { kind: "json", value: request.body, schema: destinationPresetsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: destinationPresetsResponseCreateDestinationPresetSchema },
        errorFactory: DestinationPresets.CreateDestinationPresetError,
      },
      options,
    );
  }

  /**
   * List destination presets
   *
   * @remarks
   * Lists destination presets configured in the workspace. Presets define fan-out rules for
   * publishing a single post to multiple accounts and platforms with per-channel transformations.
   *
   * @returns Destination presets list
   *
   * @throws {@link DestinationPresets.ListDestinationPresetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDestinationPresets(
    request: DestinationPresets.ListDestinationPresetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DestinationPresetsResponse, DestinationPresets.ListDestinationPresetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/destination-presets"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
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
        success: { kind: "json", schema: destinationPresetsResponseSchema },
        errorFactory: DestinationPresets.ListDestinationPresetsError,
      },
      options,
    );
  }

  /**
   * Preview preset transformations
   *
   * @remarks
   * Previews how a preset will transform a source post across its configured channels. Returns the
   * derived per-channel posts without publishing them.
   *
   * @returns Preview of transformed posts
   *
   * @throws {@link DestinationPresets.PreviewDestinationPresetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  previewDestinationPreset(
    request: DestinationPresets.PreviewDestinationPresetRequest,
    options?: RequestOptions,
  ): ApiPromise<DestinationPresetsPreviewResponse, DestinationPresets.PreviewDestinationPresetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/destination-presets/{id}/preview"),
        auth: this.#auth.bearerAuth,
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
        body: { kind: "json", value: request.body, schema: destinationPresetsPreviewRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: destinationPresetsPreviewResponseSchema },
        errorFactory: DestinationPresets.PreviewDestinationPresetError,
      },
      options,
    );
  }
}

export namespace DestinationPresets {
  export type CreateDestinationPresetRequest = {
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
    body: DestinationPresetsRequest;
  };

  export const createDestinationPresetRequestSchema: Schema<CreateDestinationPresetRequest> = s.lazySchema(
    () =>
      s.object<CreateDestinationPresetRequest>({
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        xAidellyWorkspaceId: s.optional(s.string()),
        body: destinationPresetsRequestSchema,
      }),
  );

  export class CreateDestinationPresetError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDestinationPresetError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 422, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope7", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListDestinationPresetsRequest = {
    /** Maximum number of presets to return @default 20 */
    limit?: number;
    /** Number of presets to skip @default 0 */
    offset?: number;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page. When both `cursor` and
     * offset-style parameters are sent, the cursor wins.
     */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listDestinationPresetsRequestSchema: Schema<ListDestinationPresetsRequest> = s.lazySchema(() =>
    s.object<ListDestinationPresetsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class ListDestinationPresetsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDestinationPresetsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type PreviewDestinationPresetRequest = {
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
    body: DestinationPresetsPreviewRequest;
  };

  export const previewDestinationPresetRequestSchema: Schema<PreviewDestinationPresetRequest> = s.lazySchema(
    () =>
      s.object<PreviewDestinationPresetRequest>({
        id: s.string(),
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        xAidellyWorkspaceId: s.optional(s.string()),
        body: destinationPresetsPreviewRequestSchema,
      }),
  );

  export class PreviewDestinationPresetError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreviewDestinationPresetError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

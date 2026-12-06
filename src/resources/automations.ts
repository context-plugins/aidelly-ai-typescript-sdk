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
import { usageEnvelopeSchema, type UsageEnvelope } from "../models/usage-envelope.js";
import type { Servers } from "../servers.js";

export class Automations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create content automation
   *
   * @remarks
   * Create a content automation rule from the configuration in body. Supports scheduled content
   * generation and YouTube repurposing rules. Active rules generate content and can schedule or
   * publish it according to their approval settings; returns the saved rule. Retry-safe: a repeat
   * call with the same idempotency_key returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Automations.CreateContentAutomationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContentAutomation(
    request: Automations.CreateContentAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Automations.CreateContentAutomationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/content-automations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Automations.CreateContentAutomationError,
      },
      options,
    );
  }

  /**
   * Delete content automation
   *
   * @remarks
   * Delete a content automation rule by id. Removes the saved rule so it no longer runs on future
   * triggers; returns the deletion result. Retry-safe: a repeat call with the same idempotency_key
   * returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Automations.DeleteContentAutomationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContentAutomation(
    request: Automations.DeleteContentAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Automations.DeleteContentAutomationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/content-automations/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Automations.DeleteContentAutomationError,
      },
      options,
    );
  }

  /**
   * Get content automation
   *
   * @remarks
   * Read one saved content automation rule by id, including its configuration. Read-only. It does
   * not run the automation.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Automations.GetContentAutomationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContentAutomation(
    request: Automations.GetContentAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Automations.GetContentAutomationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/content-automations/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Automations.GetContentAutomationError,
      },
      options,
    );
  }

  /**
   * List content automations
   *
   * @remarks
   * List saved content automation rules for the selected workspace. Returns rule configuration and
   * activity state; follow next_cursor for additional pages. Does not run or change rules.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Automations.ListContentAutomationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContentAutomations(
    request: Automations.ListContentAutomationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Automations.ListContentAutomationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/content-automations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [{ name: "cursor", value: request.cursor, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Automations.ListContentAutomationsError,
      },
      options,
    );
  }

  /**
   * Trigger content automation
   *
   * @remarks
   * Run a saved content automation rule by id on demand. Starts content generation with the rule's
   * configuration, and the results can be scheduled or published according to its approval
   * settings. Returns the trigger result. Retry-safe: a repeat call with the same idempotency_key
   * returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Automations.TriggerContentAutomationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  triggerContentAutomation(
    request: Automations.TriggerContentAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Automations.TriggerContentAutomationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/content-automations/{id}/trigger"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Automations.TriggerContentAutomationError,
      },
      options,
    );
  }

  /**
   * Update content automation
   *
   * @remarks
   * Update the saved content automation rule identified by id using the configuration in body.
   * Overwrites the settings that control future generation, destinations, and approval behavior;
   * active rules can schedule or publish content according to those settings. Returns the updated
   * rule. Retry-safe: a repeat call with the same idempotency_key returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Automations.UpdateContentAutomationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContentAutomation(
    request: Automations.UpdateContentAutomationRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Automations.UpdateContentAutomationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/content-automations/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Automations.UpdateContentAutomationError,
      },
      options,
    );
  }
}

export namespace Automations {
  export type CreateContentAutomationRequest = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    /**
     * Content automation rule. `trigger_type` defaults to `schedule`. Set it to `youtube_repurpose`
     * to create a standing repurposing rule (#1891): put the whole definition in `source_config` as
     * `{ source: { platform: "youtube", connectionId, channelId }, destinations: [{ platform,
     * accountId }], skipHashtags: [], autoPublish: bool, aiOptimize: bool, includeImages: bool }`.
     * `platforms`, `platform_account_ids`, `auto_approve` and `include_media` are then derived from
     * `source_config` and any values sent for them are ignored.
     */
    body: Record<string, unknown>;
  };

  export const createContentAutomationRequestSchema: Schema<CreateContentAutomationRequest> = s.lazySchema(
    () =>
      s.object<CreateContentAutomationRequest>({
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        body: s.record(s.string(), s.unknown()),
      }),
  );

  export class CreateContentAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContentAutomationError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type DeleteContentAutomationRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
  };

  export const deleteContentAutomationRequestSchema: Schema<DeleteContentAutomationRequest> = s.lazySchema(
    () =>
      s.object<DeleteContentAutomationRequest>({
        id: s.string(),
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      }),
  );

  export class DeleteContentAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContentAutomationError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type GetContentAutomationRequest = {
    id: string;
  };

  export class GetContentAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContentAutomationError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListContentAutomationsRequest = {
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page. When both `cursor` and
     * offset-style parameters are sent, the cursor wins.
     */
    cursor?: string;
  };

  export const listContentAutomationsRequestSchema: Schema<ListContentAutomationsRequest> = s.lazySchema(() =>
    s.object<ListContentAutomationsRequest>({
      cursor: s.optional(s.string().check(s.maxLength(512))),
    }),
  );

  export class ListContentAutomationsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContentAutomationsError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type TriggerContentAutomationRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: Record<string, unknown>;
  };

  export const triggerContentAutomationRequestSchema: Schema<TriggerContentAutomationRequest> = s.lazySchema(
    () =>
      s.object<TriggerContentAutomationRequest>({
        id: s.string(),
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        body: s.record(s.string(), s.unknown()),
      }),
  );

  export class TriggerContentAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<TriggerContentAutomationError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope7", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type UpdateContentAutomationRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    /**
     * Content automation rule. `trigger_type` defaults to `schedule`. Set it to `youtube_repurpose`
     * to create a standing repurposing rule (#1891): put the whole definition in `source_config` as
     * `{ source: { platform: "youtube", connectionId, channelId }, destinations: [{ platform,
     * accountId }], skipHashtags: [], autoPublish: bool, aiOptimize: bool, includeImages: bool }`.
     * `platforms`, `platform_account_ids`, `auto_approve` and `include_media` are then derived from
     * `source_config` and any values sent for them are ignored.
     */
    body: Record<string, unknown>;
  };

  export const updateContentAutomationRequestSchema: Schema<UpdateContentAutomationRequest> = s.lazySchema(
    () =>
      s.object<UpdateContentAutomationRequest>({
        id: s.string(),
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        body: s.record(s.string(), s.unknown()),
      }),
  );

  export class UpdateContentAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContentAutomationError> = [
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

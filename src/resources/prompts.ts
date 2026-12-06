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
import { promptsRunRequestSchema, type PromptsRunRequest } from "../models/prompts-run-request.js";
import { usageEnvelopeSchema, type UsageEnvelope } from "../models/usage-envelope.js";
import type { Servers } from "../servers.js";

/**
 * Prompt library execution for AI-generated content (#2005). Run prompts with custom inputs and
 * receive generated output. Listing requires `prompts:read`; running requires `prompts:write`.
 */
export class Prompts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List workspace prompts
   *
   * @remarks
   * List reusable prompt templates available in the selected workspace. Returns templates to
   * inspect and select before execution; use limit (1-50) and cursor for pagination. Does not run
   * prompts.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Prompts.ListPromptsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPrompts(
    request: Prompts.ListPromptsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Prompts.ListPromptsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prompts"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Prompts.ListPromptsError,
      },
      options,
    );
  }

  /**
   * Execute a prompt
   *
   * @remarks
   * Run a saved prompt template by id with its template variables in input_values. Generates an AI
   * result, spends the applicable AI credits, and saves the prompt run. Template ids come from
   * aidelly_list_prompts. Returns the generated result. Retry-safe: a repeat call with the same
   * idempotency_key returns the original result.
   *
   * @returns Generic successful response envelope
   *
   * @throws {@link Prompts.RunPromptError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runPrompt(
    request: Prompts.RunPromptRequest,
    options?: RequestOptions,
  ): ApiPromise<UsageEnvelope, Prompts.RunPromptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prompts/{id}/run"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: promptsRunRequestSchema },
      },
      {
        success: { kind: "json", schema: usageEnvelopeSchema },
        errorFactory: Prompts.RunPromptError,
      },
      options,
    );
  }
}

export namespace Prompts {
  export type ListPromptsRequest = {
    /** @default 20 */
    limit?: number;
    cursor?: string;
  };

  export const listPromptsRequestSchema: Schema<ListPromptsRequest> = s.lazySchema(() =>
    s.object<ListPromptsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
      cursor: s.optional(s.string()),
    }),
  );

  export class ListPromptsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPromptsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type RunPromptRequest = {
    id: string;
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: PromptsRunRequest;
  };

  export const runPromptRequestSchema: Schema<RunPromptRequest> = s.lazySchema(() =>
    s.object<RunPromptRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: promptsRunRequestSchema,
    }),
  );

  export class RunPromptError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<RunPromptError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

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
  whiteLabelConfigEnvelopeInternalSchema,
  type WhiteLabelConfigEnvelope,
} from "../models/white-label-config-envelope.js";
import {
  whiteLabelRequestInternalSchema,
  whiteLabelRequestSchema,
  type WhiteLabelRequest,
} from "../models/white-label-request.js";
import type { Servers } from "../servers.js";

/**
 * Agency white-label branding configuration (#1644). Manage logos, colors, emails, and visibility
 * toggles for white-label agency tenants.
 */
export class WhiteLabel {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get white-label configuration
   *
   * @remarks
   * Returns the current white-label branding configuration for an agency, including logo URLs,
   * colors, domain verification status, and DNS instructions.
   *
   * Domain verification status and DNS instructions are read-only here; to change the domain, use
   * the in-app domain verification flow which handles DNS challenges.
   *
   * @returns White-label configuration
   *
   * @throws {@link WhiteLabel.GetWhiteLabelConfigError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWhiteLabelConfig(
    options?: RequestOptions,
  ): ApiPromise<WhiteLabelConfigEnvelope, WhiteLabel.GetWhiteLabelConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/white-label"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: whiteLabelConfigEnvelopeInternalSchema },
        errorFactory: WhiteLabel.GetWhiteLabelConfigError,
      },
      options,
    );
  }

  /**
   * Update white-label configuration
   *
   * @remarks
   * Update the agency's white-label branding, email settings, and visibility toggles. Returns the
   * updated configuration with the current domain status. Custom domains are changed and verified
   * in the Aidelly app, which validates domain ownership. Retry-safe: a repeat call with the same
   * idempotency_key returns the original result.
   *
   * @returns White-label configuration updated
   *
   * @throws {@link WhiteLabel.UpdateWhiteLabelConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWhiteLabelConfig(
    request: WhiteLabel.UpdateWhiteLabelConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<WhiteLabelConfigEnvelope, WhiteLabel.UpdateWhiteLabelConfigError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/white-label"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: whiteLabelRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: whiteLabelConfigEnvelopeInternalSchema },
        errorFactory: WhiteLabel.UpdateWhiteLabelConfigError,
      },
      options,
    );
  }
}

export namespace WhiteLabel {
  export class GetWhiteLabelConfigError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWhiteLabelConfigError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type UpdateWhiteLabelConfigRequest = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: WhiteLabelRequest;
  };

  export const updateWhiteLabelConfigRequestSchema: Schema<UpdateWhiteLabelConfigRequest> = s.lazySchema(() =>
    s.object<UpdateWhiteLabelConfigRequest>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: whiteLabelRequestSchema,
    }),
  );

  export class UpdateWhiteLabelConfigError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWhiteLabelConfigError> = [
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

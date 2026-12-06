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
  createPhotoRequestInternalSchema,
  createPhotoRequestSchema,
  type CreatePhotoRequest,
} from "../models/create-photo-request.js";
import { createPhotoResponseSchema, type CreatePhotoResponse } from "../models/create-photo-response.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import type { Servers } from "../servers.js";

export class Photos {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Upload a photo to a platform's media gallery
   *
   * @remarks
   * Upload a single photo to a connected social platform's gallery, separate from publishing a
   * post. Distinct from `/posts` because photos and posts have different lifecycle semantics — a
   * photo lives in the platform's gallery and persists independently of any post.
   *
   * **Supported platforms:**
   * - `google_business` — uploads to a Google Business Profile location gallery. `account_id` is
   *   the location resource name (e.g. `accounts/12345/locations/67890` or the relative
   *   `locations/67890`), and `category` controls where the photo lands on the listing.
   *
   * Photos uploaded as `PROFILE` / `LOGO` / `COVER` replace the location's identity photos. Other
   * categories (EXTERIOR, INTERIOR, PRODUCT, MENU, etc.) append to the gallery.
   *
   * @returns Photo uploaded.
   *
   * @throws {@link Photos.CreatePhotoError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPhoto(
    request: Photos.CreatePhotoRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreatePhotoResponse, Photos.CreatePhotoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/photos"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createPhotoRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createPhotoResponseSchema },
        errorFactory: Photos.CreatePhotoError,
      },
      options,
    );
  }
}

export namespace Photos {
  export type CreatePhotoRequestParams = {
    /**
     * Required on all write endpoints. 1-255 printable ASCII characters (0x21-0x7E): letters,
     * digits, and punctuation such as `-`, `_`, `.`, and `:` are allowed; spaces, control
     * characters, and non-ASCII are not. Leading and trailing whitespace is trimmed. An invalid key
     * returns 400 `PUBLIC_API_IDEMPOTENCY_KEY_INVALID`; a missing key returns 400
     * `PUBLIC_API_IDEMPOTENCY_REQUIRED`. Keys are scoped to the API key, method, and path.
     */
    idempotencyKey: string;
    body: CreatePhotoRequest;
  };

  export const createPhotoRequestParamsSchema: Schema<CreatePhotoRequestParams> = s.lazySchema(() =>
    s.object<CreatePhotoRequestParams>({
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      body: createPhotoRequestSchema,
    }),
  );

  export class CreatePhotoError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Declared<"errorEnvelope6", ErrorEnvelope>
      | Declared<"errorEnvelope7", ErrorEnvelope>
      | Declared<"errorEnvelope8", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePhotoError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 404, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 409, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope6", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope7", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 502, kind: "errorEnvelope8", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  ideasInterviewQuestionsRequestInternalSchema,
  ideasInterviewQuestionsRequestSchema,
  type IdeasInterviewQuestionsRequest,
} from "../models/ideas-interview-questions-request.js";
import {
  ideasInterviewQuestionsResponseSchema,
  type IdeasInterviewQuestionsResponse,
} from "../models/ideas-interview-questions-response.js";
import type { Servers } from "../servers.js";

/**
 * Brand Interview question track generator (#812). Public API preview.
 */
export class BrandInterview {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Generate a Brand Interview question track
   *
   * @remarks
   * Public API preview. Returns a brand-aware list of interview questions for the current
   * workspace. Default count is 8. The client walks the user through them one at a time and POSTs
   * each answer to /ideas as a new idea with `origin = brand_interview`.
   *
   * @returns Generated question track
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateBrandInterviewQuestions(
    request: BrandInterview.GenerateBrandInterviewQuestionsRequest,
    options?: RequestOptions,
  ): ApiPromise<IdeasInterviewQuestionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ideas/interview/questions"),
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
          schema: s.optional(s.lazy(() => ideasInterviewQuestionsRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: ideasInterviewQuestionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace BrandInterview {
  export type GenerateBrandInterviewQuestionsRequest = {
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
    body?: IdeasInterviewQuestionsRequest;
  };

  export const generateBrandInterviewQuestionsRequestSchema: Schema<GenerateBrandInterviewQuestionsRequest> =
    s.lazySchema(() =>
      s.object<GenerateBrandInterviewQuestionsRequest>({
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        xAidellyWorkspaceId: s.optional(s.string()),
        body: s.optional(s.lazy(() => ideasInterviewQuestionsRequestSchema)),
      }),
    );
}

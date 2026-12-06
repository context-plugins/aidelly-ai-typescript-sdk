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
import { genericListResponseSchema, type GenericListResponse } from "../models/generic-list-response.js";
import type { Servers } from "../servers.js";

export class ImageEditor {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List saved image-editor outputs
   *
   * @remarks
   * Returns the workspace's saved AI-generated and edited image outputs, freshest first.
   *
   * @returns Generic list envelope. Used by list endpoints whose item shape is described in the
   * endpoint summary rather than a top-level schema.
   *
   * @throws {@link ImageEditor.ListImageEditorOutputsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listImageEditorOutputs(
    request: ImageEditor.ListImageEditorOutputsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GenericListResponse, ImageEditor.ListImageEditorOutputsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/image-editor/outputs"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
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
        success: { kind: "json", schema: genericListResponseSchema },
        errorFactory: ImageEditor.ListImageEditorOutputsError,
      },
      options,
    );
  }
}

export namespace ImageEditor {
  export type ListImageEditorOutputsRequest = {
    /** @default 50 */
    limit?: number;
    /**
     * Opaque cursor from a previous response's `next_cursor`. Treat it as opaque; its encoding is
     * not part of the contract. Omit to start at the first page. When both `cursor` and
     * offset-style parameters are sent, the cursor wins.
     */
    cursor?: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export const listImageEditorOutputsRequestSchema: Schema<ListImageEditorOutputsRequest> = s.lazySchema(() =>
    s.object<ListImageEditorOutputsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export class ListImageEditorOutputsError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Declared<"errorEnvelope4", ErrorEnvelope>
      | Declared<"errorEnvelope5", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListImageEditorOutputsError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 403, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope4", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 500, kind: "errorEnvelope5", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }
}

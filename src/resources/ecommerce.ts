import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  connectEcommerceStoreRequestSchema,
  type ConnectEcommerceStoreRequest,
} from "../models/connect-ecommerce-store-request.js";
import {
  ecommerceProductsResponseInternalSchema,
  type EcommerceProductsResponse,
} from "../models/ecommerce-products-response.js";
import {
  ecommerceStoresResponseDisconnectEcommerceStoreSchema,
  type EcommerceStoresResponseDisconnectEcommerceStore,
} from "../models/ecommerce-stores-response-disconnect-ecommerce-store.js";
import {
  ecommerceStoresResponseWithDataAsEcommerceStoreInternalSchema,
  type EcommerceStoresResponseWithDataAsEcommerceStore,
} from "../models/ecommerce-stores-response-with-data-as-ecommerce-store.js";
import {
  ecommerceStoresResponseInternalSchema,
  type EcommerceStoresResponse,
} from "../models/ecommerce-stores-response.js";
import {
  ecommerceStoresSyncResponseSchema,
  type EcommerceStoresSyncResponse,
} from "../models/ecommerce-stores-sync-response.js";
import { errorEnvelopeInternalSchema, type ErrorEnvelope } from "../models/error-envelope.js";
import type { Servers } from "../servers.js";

/**
 * E-commerce store connections (Shopify, WooCommerce, Etsy, Wix) and product browsing. Public API
 * preview — route handlers ship in a follow-up release; in-app behavior already lives at
 * /api/ecommerce/*.
 */
export class Ecommerce {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Connect a new e-commerce store
   *
   * @remarks
   * Public API preview. Verifies credentials against the provider, persists the connection, and
   * kicks off the initial product sync. Credentials are discriminated on `provider` — current
   * Shopify apps use a Client ID + Client secret, legacy Shopify apps may use an access token,
   * WooCommerce needs consumer key+secret, and Etsy/Wix use OAuth tokens.
   *
   * @returns Store connected; initial sync queued
   *
   * @throws {@link Ecommerce.ConnectEcommerceStoreError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  connectEcommerceStore(
    request: Ecommerce.ConnectEcommerceStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<EcommerceStoresResponseWithDataAsEcommerceStore, Ecommerce.ConnectEcommerceStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ecommerce/stores"),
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
        body: { kind: "json", value: request.body, schema: connectEcommerceStoreRequestSchema },
      },
      {
        success: { kind: "json", schema: ecommerceStoresResponseWithDataAsEcommerceStoreInternalSchema },
        errorFactory: Ecommerce.ConnectEcommerceStoreError,
      },
      options,
    );
  }

  /**
   * Disconnect an e-commerce store
   *
   * @remarks
   * Public API preview. Revokes the stored credential and stops future syncs. Already-imported
   * products stay available so previously scheduled posts don't break.
   *
   * @returns Disconnected
   *
   * @throws {@link Ecommerce.DisconnectEcommerceStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disconnectEcommerceStore(
    request: Ecommerce.DisconnectEcommerceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<EcommerceStoresResponseDisconnectEcommerceStore, Ecommerce.DisconnectEcommerceStoreError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ecommerce/stores/{id}"),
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecommerceStoresResponseDisconnectEcommerceStoreSchema },
        errorFactory: Ecommerce.DisconnectEcommerceStoreError,
      },
      options,
    );
  }

  /**
   * Get one connected e-commerce store
   *
   * @remarks
   * Read one connected e-commerce store by id. Read-only.
   *
   * @returns Store detail
   *
   * @throws {@link Ecommerce.GetEcommerceStoreError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEcommerceStore(
    request: Ecommerce.GetEcommerceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<EcommerceStoresResponseWithDataAsEcommerceStore, Ecommerce.GetEcommerceStoreError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecommerce/stores/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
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
        success: { kind: "json", schema: ecommerceStoresResponseWithDataAsEcommerceStoreInternalSchema },
        errorFactory: Ecommerce.GetEcommerceStoreError,
      },
      options,
    );
  }

  /**
   * List products across connected stores
   *
   * @remarks
   * Public API preview. Returns active products from the workspace's connected stores. Filter by
   * store id, search by title or SKU.
   *
   * @returns Product list
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEcommerceProducts(
    request: Ecommerce.ListEcommerceProductsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EcommerceProductsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecommerce/products"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "store_id", value: request.storeId, schema: s.optional(s.string()) },
          { name: "q", value: request.q, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: ecommerceProductsResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List connected e-commerce stores for the workspace
   *
   * @remarks
   * Public API preview. Returns Shopify, WooCommerce, Etsy, and Wix connections scoped to the
   * current workspace. Route handler ships in a follow-up release; today this is available at
   * /api/ecommerce/stores.
   *
   * @returns List of connected stores
   *
   * @throws {@link Ecommerce.ListEcommerceStoresError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEcommerceStores(
    request: Ecommerce.ListEcommerceStoresRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EcommerceStoresResponse, Ecommerce.ListEcommerceStoresError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecommerce/stores"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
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
        success: { kind: "json", schema: ecommerceStoresResponseInternalSchema },
        errorFactory: Ecommerce.ListEcommerceStoresError,
      },
      options,
    );
  }

  /**
   * Re-sync products for a connected store
   *
   * @remarks
   * Public API preview. Incremental sync — Aidelly only fetches what changed since the last sync.
   * Large catalogs stream in the background without blocking the response.
   *
   * @returns Sync queued
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AidellyAiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  syncEcommerceStore(
    request: Ecommerce.SyncEcommerceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<EcommerceStoresSyncResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ecommerce/stores/{id}/sync"),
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecommerceStoresSyncResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Ecommerce {
  export type ConnectEcommerceStoreRequestParams = {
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
    body: ConnectEcommerceStoreRequest;
  };

  export const connectEcommerceStoreRequestParamsSchema: Schema<ConnectEcommerceStoreRequestParams> =
    s.lazySchema(() =>
      s.object<ConnectEcommerceStoreRequestParams>({
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        xAidellyWorkspaceId: s.optional(s.string()),
        body: connectEcommerceStoreRequestSchema,
      }),
    );

  export class ConnectEcommerceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Declared<"errorEnvelope3", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConnectEcommerceStoreError> = [
      { on: 400, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 401, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope3", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type DisconnectEcommerceStoreRequest = {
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
  };

  export const disconnectEcommerceStoreRequestSchema: Schema<DisconnectEcommerceStoreRequest> = s.lazySchema(
    () =>
      s.object<DisconnectEcommerceStoreRequest>({
        id: s.string(),
        idempotencyKey: s
          .string()
          .check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
        xAidellyWorkspaceId: s.optional(s.string()),
      }),
  );

  export class DisconnectEcommerceStoreError extends ApiError {
    declare readonly payload: Declared<"errorEnvelope", ErrorEnvelope> | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectEcommerceStoreError> = [
      { on: 404, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type GetEcommerceStoreRequest = {
    id: string;
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export class GetEcommerceStoreError extends ApiError {
    declare readonly payload: Declared<"errorEnvelope", ErrorEnvelope> | Undeclared;

    static readonly errors: ErrorDecoders<GetEcommerceStoreError> = [
      { on: 404, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type ListEcommerceProductsRequest = {
    storeId?: string;
    /** Title / SKU substring search. */
    q?: string;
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

  export const listEcommerceProductsRequestSchema: Schema<ListEcommerceProductsRequest> = s.lazySchema(() =>
    s.object<ListEcommerceProductsRequest>({
      storeId: s.optional(s.string()),
      q: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      cursor: s.optional(s.string().check(s.maxLength(512))),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );

  export type ListEcommerceStoresRequest = {
    /** Optional workspace scope override for workspace-compatible API keys. */
    xAidellyWorkspaceId?: string;
  };

  export class ListEcommerceStoresError extends ApiError {
    declare readonly payload:
      | Declared<"errorEnvelope", ErrorEnvelope>
      | Declared<"errorEnvelope2", ErrorEnvelope>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEcommerceStoresError> = [
      { on: 401, kind: "errorEnvelope", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
      { on: 429, kind: "errorEnvelope2", decode: { kind: "json", schema: errorEnvelopeInternalSchema } },
    ];
  }

  export type SyncEcommerceStoreRequest = {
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
  };

  export const syncEcommerceStoreRequestSchema: Schema<SyncEcommerceStoreRequest> = s.lazySchema(() =>
    s.object<SyncEcommerceStoreRequest>({
      id: s.string(),
      idempotencyKey: s.string().check(s.minLength(1), s.maxLength(255), s.pattern("^[\\x21-\\x7E]{1,255}$")),
      xAidellyWorkspaceId: s.optional(s.string()),
    }),
  );
}

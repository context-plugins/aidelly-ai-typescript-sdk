import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecommerceStoreInternalSchema,
  ecommerceStoreSchema,
  type EcommerceStore,
} from "./ecommerce-store.js";

export type EcommerceStoresResponseWithDataAsEcommerceStore = {
  success?: boolean;
  data?: EcommerceStore;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ecommerceStoresResponseWithDataAsEcommerceStoreProperties: s.Shape<EcommerceStoresResponseWithDataAsEcommerceStore> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => ecommerceStoreInternalSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  };

export const ecommerceStoresResponseWithDataAsEcommerceStoreInternalSchema: Schema<EcommerceStoresResponseWithDataAsEcommerceStore> =
  s.object<EcommerceStoresResponseWithDataAsEcommerceStore>(
    ecommerceStoresResponseWithDataAsEcommerceStoreProperties,
    { additionalProperties: s.json() },
  );

export const ecommerceStoresResponseWithDataAsEcommerceStoreSchema: Schema<EcommerceStoresResponseWithDataAsEcommerceStore> =
  s.lazySchema(() =>
    s.object<EcommerceStoresResponseWithDataAsEcommerceStore>(
      {
        ...ecommerceStoresResponseWithDataAsEcommerceStoreProperties,
        data: s.optional(s.lazy(() => ecommerceStoreSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

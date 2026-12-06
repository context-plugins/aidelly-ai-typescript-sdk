import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecommerceStoreDeleteResponseSchema,
  type EcommerceStoreDeleteResponse,
} from "./ecommerce-store-delete-response.js";

export type EcommerceStoresResponseDisconnectEcommerceStore = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: EcommerceStoreDeleteResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecommerceStoresResponseDisconnectEcommerceStoreSchema: Schema<EcommerceStoresResponseDisconnectEcommerceStore> =
  s.object<EcommerceStoresResponseDisconnectEcommerceStore>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => ecommerceStoreDeleteResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataEcommerceStoresSyncResponseSchema,
  type DataEcommerceStoresSyncResponse,
} from "./data-ecommerce-stores-sync-response.js";

export type EcommerceStoresSyncResponse = {
  success?: boolean;
  data?: DataEcommerceStoresSyncResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecommerceStoresSyncResponseSchema: Schema<EcommerceStoresSyncResponse> =
  s.object<EcommerceStoresSyncResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataEcommerceStoresSyncResponseSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

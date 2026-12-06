import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataEcommerceProductsResponseInternalSchema,
  dataEcommerceProductsResponseSchema,
  type DataEcommerceProductsResponse,
} from "./data-ecommerce-products-response.js";

export type EcommerceProductsResponse = {
  success?: boolean;
  data?: DataEcommerceProductsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ecommerceProductsResponseProperties: s.Shape<EcommerceProductsResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataEcommerceProductsResponseInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const ecommerceProductsResponseInternalSchema: Schema<EcommerceProductsResponse> =
  s.object<EcommerceProductsResponse>(ecommerceProductsResponseProperties, {
    additionalProperties: s.json(),
  });

export const ecommerceProductsResponseSchema: Schema<EcommerceProductsResponse> = s.lazySchema(() =>
  s.object<EcommerceProductsResponse>(
    {
      ...ecommerceProductsResponseProperties,
      data: s.optional(s.lazy(() => dataEcommerceProductsResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

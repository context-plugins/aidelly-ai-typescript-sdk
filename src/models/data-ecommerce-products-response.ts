import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecommerceProductInternalSchema,
  ecommerceProductSchema,
  type EcommerceProduct,
} from "./ecommerce-product.js";

export type DataEcommerceProductsResponse = {
  products?: EcommerceProduct[];
  /** Whether another page exists after this one. */
  hasMore?: boolean;
  /** Opaque cursor for the next page; null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataEcommerceProductsResponseProperties: s.Shape<DataEcommerceProductsResponse> = {
  products: s.optional(s.array(s.lazy(() => ecommerceProductInternalSchema))),
  hasMore: s.optional(s.boolean()),
  nextCursor: s.optionalNullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const dataEcommerceProductsResponseInternalSchema: Schema<DataEcommerceProductsResponse> =
  s.object<DataEcommerceProductsResponse>(dataEcommerceProductsResponseProperties, {
    additionalProperties: s.json(),
  });

export const dataEcommerceProductsResponseSchema: Schema<DataEcommerceProductsResponse> = s.lazySchema(() =>
  s.object<DataEcommerceProductsResponse>(
    {
      ...dataEcommerceProductsResponseProperties,
      products: s.optional(s.array(s.lazy(() => ecommerceProductSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

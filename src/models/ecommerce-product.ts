import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecommerceProviderSchema, type EcommerceProvider } from "./ecommerce-provider.js";

export type EcommerceProduct = {
  id: string;
  storeId: string;
  provider: EcommerceProvider;
  externalId?: string;
  title: string;
  description?: string | null;
  primaryImageUrl?: string | null;
  productUrl: string;
  /** Decimal as string. */
  price?: string | null;
  /** ISO-4217. */
  currency?: string | null;
  sku?: string | null;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ecommerceProductProperties: s.Shape<EcommerceProduct> = {
  id: s.string(),
  storeId: s.string(),
  provider: ecommerceProviderSchema,
  externalId: s.optional(s.string()),
  title: s.string(),
  description: s.optionalNullable(s.string()),
  primaryImageUrl: s.optionalNullable(s.string()),
  productUrl: s.string(),
  price: s.optionalNullable(s.string()),
  currency: s.optionalNullable(s.string()),
  sku: s.optionalNullable(s.string()),
  updatedAt: s.optional(s.dateTime()),
  _keysMap: {
    storeId: "store_id",
    externalId: "external_id",
    primaryImageUrl: "primary_image_url",
    productUrl: "product_url",
    updatedAt: "updated_at",
  },
};

export const ecommerceProductInternalSchema: Schema<EcommerceProduct> = s.object<EcommerceProduct>(
  ecommerceProductProperties,
  { additionalProperties: s.json() },
);

export const ecommerceProductSchema: Schema<EcommerceProduct> = s.lazySchema(() =>
  s.object<EcommerceProduct>(
    {
      ...ecommerceProductProperties,
      primaryImageUrl: s.optionalNullable(s.string().check(s.url())),
      productUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);

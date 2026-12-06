import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecommerceProviderSchema, type EcommerceProvider } from "./ecommerce-provider.js";
import {
  statusAidellyPublicEcommerceApiSchema,
  type StatusAidellyPublicEcommerceApi,
} from "./status-aidelly-public-ecommerce-api.js";

export type EcommerceStore = {
  id: string;
  provider: EcommerceProvider;
  shopDomain: string;
  status: StatusAidellyPublicEcommerceApi;
  productCount?: number;
  lastSyncedAt?: Date | null;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ecommerceStoreProperties: s.Shape<EcommerceStore> = {
  id: s.string(),
  provider: ecommerceProviderSchema,
  shopDomain: s.string(),
  status: statusAidellyPublicEcommerceApiSchema,
  productCount: s.optional(s.int()),
  lastSyncedAt: s.optionalNullable(s.dateTime()),
  createdAt: s.optional(s.dateTime()),
  _keysMap: {
    shopDomain: "shop_domain",
    productCount: "product_count",
    lastSyncedAt: "last_synced_at",
    createdAt: "created_at",
  },
};

export const ecommerceStoreInternalSchema: Schema<EcommerceStore> = s.object<EcommerceStore>(
  ecommerceStoreProperties,
  { additionalProperties: s.json() },
);

export const ecommerceStoreSchema: Schema<EcommerceStore> = s.lazySchema(() =>
  s.object<EcommerceStore>(
    {
      ...ecommerceStoreProperties,
      productCount: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);

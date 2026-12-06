import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EcommerceProvider = {
  Shopify: "shopify",
  Woocommerce: "woocommerce",
  Etsy: "etsy",
  Wix: "wix",
} as const;
export type EcommerceProvider = (typeof EcommerceProvider)[keyof typeof EcommerceProvider] | (string & {});

export const ecommerceProviderSchema: EnumSchema<EcommerceProvider> =
  s.enumOf<EcommerceProvider>(EcommerceProvider);

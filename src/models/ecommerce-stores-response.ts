import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicEcommerceApiInternalSchema,
  dataAidellyPublicEcommerceApiSchema,
  type DataAidellyPublicEcommerceApi,
} from "./data-aidelly-public-ecommerce-api.js";

export type EcommerceStoresResponse = {
  success?: boolean;
  data?: DataAidellyPublicEcommerceApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ecommerceStoresResponseProperties: s.Shape<EcommerceStoresResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataAidellyPublicEcommerceApiInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const ecommerceStoresResponseInternalSchema: Schema<EcommerceStoresResponse> =
  s.object<EcommerceStoresResponse>(ecommerceStoresResponseProperties, { additionalProperties: s.json() });

export const ecommerceStoresResponseSchema: Schema<EcommerceStoresResponse> = s.lazySchema(() =>
  s.object<EcommerceStoresResponse>(
    {
      ...ecommerceStoresResponseProperties,
      data: s.optional(s.lazy(() => dataAidellyPublicEcommerceApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

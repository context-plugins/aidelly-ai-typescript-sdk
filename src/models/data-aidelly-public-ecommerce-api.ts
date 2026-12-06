import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecommerceStoreInternalSchema,
  ecommerceStoreSchema,
  type EcommerceStore,
} from "./ecommerce-store.js";

export type DataAidellyPublicEcommerceApi = {
  stores?: EcommerceStore[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicEcommerceApiProperties: s.Shape<DataAidellyPublicEcommerceApi> = {
  stores: s.optional(s.array(s.lazy(() => ecommerceStoreInternalSchema))),
};

export const dataAidellyPublicEcommerceApiInternalSchema: Schema<DataAidellyPublicEcommerceApi> =
  s.object<DataAidellyPublicEcommerceApi>(dataAidellyPublicEcommerceApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicEcommerceApiSchema: Schema<DataAidellyPublicEcommerceApi> = s.lazySchema(() =>
  s.object<DataAidellyPublicEcommerceApi>(
    {
      ...dataAidellyPublicEcommerceApiProperties,
      stores: s.optional(s.array(s.lazy(() => ecommerceStoreSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

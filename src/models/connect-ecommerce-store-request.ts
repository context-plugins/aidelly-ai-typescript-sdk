import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecommerceProviderSchema, type EcommerceProvider } from "./ecommerce-provider.js";
import {
  credentialsConnectEcommerceStoreRequestOneOfSchema,
  type CredentialsConnectEcommerceStoreRequestOneOf,
} from "./unions/credentials-connect-ecommerce-store-request-one-of.js";

export type ConnectEcommerceStoreRequest = {
  provider: EcommerceProvider;
  shopDomain: string;
  credentials: CredentialsConnectEcommerceStoreRequestOneOf;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectEcommerceStoreRequestSchema: Schema<ConnectEcommerceStoreRequest> =
  s.object<ConnectEcommerceStoreRequest>(
    {
      provider: ecommerceProviderSchema,
      shopDomain: s.string(),
      credentials: credentialsConnectEcommerceStoreRequestOneOfSchema,
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** WooCommerce REST API credentials. */
export type CredentialsConnectEcommerceStoreRequestWithConsumerKey = {
  consumerKey: string;
  consumerSecret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsConnectEcommerceStoreRequestWithConsumerKeySchema: Schema<CredentialsConnectEcommerceStoreRequestWithConsumerKey> =
  s.object<CredentialsConnectEcommerceStoreRequestWithConsumerKey>(
    {
      consumerKey: s.string(),
      consumerSecret: s.string(),
    },
    { additionalProperties: s.json() },
  );

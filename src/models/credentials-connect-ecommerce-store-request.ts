import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Legacy Shopify, Etsy, or Wix credentials. */
export type CredentialsConnectEcommerceStoreRequest = {
  accessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsConnectEcommerceStoreRequestSchema: Schema<CredentialsConnectEcommerceStoreRequest> =
  s.object<CredentialsConnectEcommerceStoreRequest>(
    {
      accessToken: s.string(),
    },
    { additionalProperties: s.json() },
  );

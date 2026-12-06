import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  credentialsConnectEcommerceStoreRequestWithConsumerKeySchema,
  type CredentialsConnectEcommerceStoreRequestWithConsumerKey,
} from "../credentials-connect-ecommerce-store-request-with-consumer-key.js";
import {
  credentialsConnectEcommerceStoreRequestSchema,
  type CredentialsConnectEcommerceStoreRequest,
} from "../credentials-connect-ecommerce-store-request.js";
import { credentialsSchema, type Credentials } from "../credentials.js";

export type CredentialsConnectEcommerceStoreRequestOneOf =
  | Credentials
  | CredentialsConnectEcommerceStoreRequestWithConsumerKey
  | CredentialsConnectEcommerceStoreRequest;

export const credentialsConnectEcommerceStoreRequestOneOfSchema: Schema<CredentialsConnectEcommerceStoreRequestOneOf> =
  s.of<CredentialsConnectEcommerceStoreRequestOneOf>(
    s.union([
      s.lazy(() => credentialsSchema),
      s.lazy(() => credentialsConnectEcommerceStoreRequestWithConsumerKeySchema),
      s.lazy(() => credentialsConnectEcommerceStoreRequestSchema),
    ]),
  );

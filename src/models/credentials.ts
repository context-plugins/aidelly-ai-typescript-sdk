import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Current Shopify Dev Dashboard app credentials. */
export type Credentials = {
  clientId: string;
  clientSecret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsSchema: Schema<Credentials> = s.object<Credentials>(
  {
    clientId: s.string(),
    clientSecret: s.string(),
  },
  { additionalProperties: s.json() },
);

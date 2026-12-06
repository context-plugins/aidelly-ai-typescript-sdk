import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcommerceStoreDeleteResponse = {
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecommerceStoreDeleteResponseSchema: Schema<EcommerceStoreDeleteResponse> =
  s.object<EcommerceStoreDeleteResponse>(
    {
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

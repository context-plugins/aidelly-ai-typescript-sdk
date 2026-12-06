import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrandProfileResponse = {
  brandProfile?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandProfileResponseSchema: Schema<BrandProfileResponse> = s.object<BrandProfileResponse>(
  {
    brandProfile: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      brandProfile: "brand_profile",
    },
  },
  { additionalProperties: s.json() },
);

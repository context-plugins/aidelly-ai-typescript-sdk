import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandProfileResponseSchema, type BrandProfileResponse } from "./brand-profile-response.js";

export type BrandProfileResponseWithSuccess = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: BrandProfileResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandProfileResponseWithSuccessSchema: Schema<BrandProfileResponseWithSuccess> =
  s.object<BrandProfileResponseWithSuccess>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => brandProfileResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

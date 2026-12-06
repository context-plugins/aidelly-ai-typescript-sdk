import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenericDeleteResponse = {
  /** @default true */
  success?: true;
  requestId: string;
  /** Empty object for delete responses */
  data?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const genericDeleteResponseSchema: Schema<GenericDeleteResponse> = s.object<GenericDeleteResponse>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

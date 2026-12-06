import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenericListResponse = {
  /** @default true */
  success?: true;
  requestId: string;
  data: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const genericListResponseSchema: Schema<GenericListResponse> = s.object<GenericListResponse>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.record(s.string(), s.unknown()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

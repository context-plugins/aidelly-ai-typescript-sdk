import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenericResponse = {
  /** @default true */
  success?: true;
  requestId: string;
  data: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const genericResponseSchema: Schema<GenericResponse> = s.object<GenericResponse>(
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

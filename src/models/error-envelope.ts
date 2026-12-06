import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorInternalSchema, errorSchema, type Error } from "./error.js";

export type ErrorEnvelope = {
  /** @default false */
  success?: false;
  requestId: string;
  error: Error;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorEnvelopeProperties: s.Shape<ErrorEnvelope> = {
  success: s.defaulted(s.literal(false), false),
  requestId: s.string(),
  error: errorInternalSchema,
  _keysMap: {
    requestId: "request_id",
  },
};

export const errorEnvelopeInternalSchema: Schema<ErrorEnvelope> = s.object<ErrorEnvelope>(
  errorEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const errorEnvelopeSchema: Schema<ErrorEnvelope> = s.lazySchema(() =>
  s.object<ErrorEnvelope>(
    {
      ...errorEnvelopeProperties,
      error: errorSchema,
    },
    { additionalProperties: s.json() },
  ),
);

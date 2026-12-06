import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvelopeBase = {
  success: boolean;
  requestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const envelopeBaseSchema: Schema<EnvelopeBase> = s.object<EnvelopeBase>(
  {
    success: s.boolean(),
    requestId: s.string(),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

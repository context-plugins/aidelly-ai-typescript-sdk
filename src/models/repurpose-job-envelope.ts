import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataRepurposeJobEnvelopeSchema,
  type DataRepurposeJobEnvelope,
} from "./data-repurpose-job-envelope.js";

export type RepurposeJobEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data: DataRepurposeJobEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repurposeJobEnvelopeSchema: Schema<RepurposeJobEnvelope> = s.object<RepurposeJobEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: dataRepurposeJobEnvelopeSchema,
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

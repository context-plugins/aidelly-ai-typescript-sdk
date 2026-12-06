import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicRepurposeApiSchema,
  type DataAidellyPublicRepurposeApi,
} from "./data-aidelly-public-repurpose-api.js";

export type RepurposeJobListEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data: DataAidellyPublicRepurposeApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repurposeJobListEnvelopeSchema: Schema<RepurposeJobListEnvelope> =
  s.object<RepurposeJobListEnvelope>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: dataAidellyPublicRepurposeApiSchema,
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

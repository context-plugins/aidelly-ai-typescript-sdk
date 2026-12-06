import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicUsageApiSchema,
  type DataAidellyPublicUsageApi,
} from "./data-aidelly-public-usage-api.js";

export type AiCreditBalanceEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataAidellyPublicUsageApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiCreditBalanceEnvelopeSchema: Schema<AiCreditBalanceEnvelope> =
  s.object<AiCreditBalanceEnvelope>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => dataAidellyPublicUsageApiSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

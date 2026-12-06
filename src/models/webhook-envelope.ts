import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicWebhooksApiSchema,
  type DataAidellyPublicWebhooksApi,
} from "./data-aidelly-public-webhooks-api.js";

export type WebhookEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataAidellyPublicWebhooksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEnvelopeSchema: Schema<WebhookEnvelope> = s.object<WebhookEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataAidellyPublicWebhooksApiSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

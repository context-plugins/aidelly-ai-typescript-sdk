import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookDeliveriesListResponseSchema,
  type WebhookDeliveriesListResponse,
} from "./webhook-deliveries-list-response.js";

export type WebhooksDeliveriesResponse = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: WebhookDeliveriesListResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhooksDeliveriesResponseSchema: Schema<WebhooksDeliveriesResponse> =
  s.object<WebhooksDeliveriesResponse>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => webhookDeliveriesListResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookDeliverySchema, type WebhookDelivery } from "./webhook-delivery.js";

export type WebhookDeliveriesListResponse = {
  items?: WebhookDelivery[];
  count?: number;
  cursor?: string | null;
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDeliveriesListResponseSchema: Schema<WebhookDeliveriesListResponse> =
  s.object<WebhookDeliveriesListResponse>(
    {
      items: s.optional(s.array(s.lazy(() => webhookDeliverySchema))),
      count: s.optional(s.int()),
      cursor: s.optionalNullable(s.string()),
      nextCursor: s.optionalNullable(s.string()),
      _keysMap: {
        nextCursor: "next_cursor",
      },
    },
    { additionalProperties: s.json() },
  );

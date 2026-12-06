import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAidellyPublicWebhooksApiSchema,
  type StatusAidellyPublicWebhooksApi,
} from "./status-aidelly-public-webhooks-api.js";

/** A webhook delivery attempt */
export type WebhookDelivery = {
  id?: string;
  event?: string;
  eventId?: string;
  status?: StatusAidellyPublicWebhooksApi;
  attemptCount?: number;
  lastStatusCode?: number | null;
  lastError?: string | null;
  nextAttemptAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDeliverySchema: Schema<WebhookDelivery> = s.object<WebhookDelivery>(
  {
    id: s.optional(s.string()),
    event: s.optional(s.string()),
    eventId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAidellyPublicWebhooksApiSchema)),
    attemptCount: s.optional(s.int()),
    lastStatusCode: s.optionalNullable(s.int()),
    lastError: s.optionalNullable(s.string()),
    nextAttemptAt: s.optionalNullable(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      eventId: "event_id",
      attemptCount: "attempt_count",
      lastStatusCode: "last_status_code",
      lastError: "last_error",
      nextAttemptAt: "next_attempt_at",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueueItem = {
  id?: string;
  platform?: string;
  scheduledAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueItemSchema: Schema<QueueItem> = s.object<QueueItem>(
  {
    id: s.optional(s.string()),
    platform: s.optional(s.string()),
    scheduledAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlotQueue = {
  weekday?: number;
  hour?: number;
  minute?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slotQueueSchema: Schema<SlotQueue> = s.object<SlotQueue>(
  {
    weekday: s.optional(s.int()),
    hour: s.optional(s.int()),
    minute: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

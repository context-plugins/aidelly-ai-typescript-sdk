import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlotQueuesRequest = {
  /** 0=Sunday through 6=Saturday */
  weekday: number;
  hour: number;
  minute: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const slotQueuesRequestProperties: s.Shape<SlotQueuesRequest> = {
  weekday: s.int(),
  hour: s.int(),
  minute: s.int(),
};

export const slotQueuesRequestInternalSchema: Schema<SlotQueuesRequest> = s.object<SlotQueuesRequest>(
  slotQueuesRequestProperties,
  { additionalProperties: s.json() },
);

export const slotQueuesRequestSchema: Schema<SlotQueuesRequest> = s.lazySchema(() =>
  s.object<SlotQueuesRequest>(
    {
      ...slotQueuesRequestProperties,
      weekday: s.int().check(s.gte(0), s.lte(6)),
      hour: s.int().check(s.gte(0), s.lte(23)),
      minute: s.int().check(s.gte(0), s.lte(59)),
    },
    { additionalProperties: s.json() },
  ),
);

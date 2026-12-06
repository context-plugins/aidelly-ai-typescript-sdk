import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Slot = {
  /** 0=Sunday through 6=Saturday */
  weekday?: number;
  hour?: number;
  minute?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const slotProperties: s.Shape<Slot> = {
  weekday: s.optional(s.int()),
  hour: s.optional(s.int()),
  minute: s.optional(s.int()),
};

export const slotInternalSchema: Schema<Slot> = s.object<Slot>(slotProperties, {
  additionalProperties: s.json(),
});

export const slotSchema: Schema<Slot> = s.lazySchema(() =>
  s.object<Slot>(
    {
      ...slotProperties,
      weekday: s.optional(s.int().check(s.gte(0), s.lte(6))),
      hour: s.optional(s.int().check(s.gte(0), s.lte(23))),
      minute: s.optional(s.int().check(s.gte(0), s.lte(59))),
    },
    { additionalProperties: s.json() },
  ),
);

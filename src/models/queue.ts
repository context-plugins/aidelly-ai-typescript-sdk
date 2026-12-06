import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelAidellyPublicQueuesApiSchema,
  type ChannelAidellyPublicQueuesApi,
} from "./channel-aidelly-public-queues-api.js";
import { slotInternalSchema, slotSchema, type Slot } from "./slot.js";

export type Queue = {
  id?: string;
  name?: string;
  timezone?: string;
  paused?: boolean;
  recycle?: boolean;
  shuffle?: boolean;
  slots?: Slot[];
  channels?: ChannelAidellyPublicQueuesApi[];
  nextSlotAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const queueProperties: s.Shape<Queue> = {
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  timezone: s.optional(s.string()),
  paused: s.optional(s.boolean()),
  recycle: s.optional(s.boolean()),
  shuffle: s.optional(s.boolean()),
  slots: s.optional(s.array(s.lazy(() => slotInternalSchema))),
  channels: s.optional(s.array(s.lazy(() => channelAidellyPublicQueuesApiSchema))),
  nextSlotAt: s.optionalNullable(s.dateTime()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
};

export const queueInternalSchema: Schema<Queue> = s.object<Queue>(queueProperties, {
  additionalProperties: s.json(),
});

export const queueSchema: Schema<Queue> = s.lazySchema(() =>
  s.object<Queue>(
    {
      ...queueProperties,
      slots: s.optional(s.array(s.lazy(() => slotSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

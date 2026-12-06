import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelAidellyPublicQueuesApiSchema,
  type ChannelAidellyPublicQueuesApi,
} from "./channel-aidelly-public-queues-api.js";
import { slotQueueSchema, type SlotQueue } from "./slot-queue.js";

export type QueueData = {
  id?: string;
  name?: string;
  timezone?: string;
  paused?: boolean;
  recycle?: boolean;
  shuffle?: boolean;
  slots?: SlotQueue[];
  channels?: ChannelAidellyPublicQueuesApi[];
  nextSlotAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueDataSchema: Schema<QueueData> = s.object<QueueData>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    timezone: s.optional(s.string()),
    paused: s.optional(s.boolean()),
    recycle: s.optional(s.boolean()),
    shuffle: s.optional(s.boolean()),
    slots: s.optional(s.array(s.lazy(() => slotQueueSchema))),
    channels: s.optional(s.array(s.lazy(() => channelAidellyPublicQueuesApiSchema))),
    nextSlotAt: s.optionalNullable(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

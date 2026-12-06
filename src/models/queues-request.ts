import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelQueuesRequestSchema, type ChannelQueuesRequest } from "./channel-queues-request.js";
import {
  slotQueuesRequestInternalSchema,
  slotQueuesRequestSchema,
  type SlotQueuesRequest,
} from "./slot-queues-request.js";

export type QueuesRequest = {
  /** Queue name */
  name: string;
  /** Time slots when queue should post */
  slots: SlotQueuesRequest[];
  /** IANA timezone ID for slot times (e.g. America/New_York) */
  timezone?: string;
  /** Channels to post to from this queue */
  channels?: ChannelQueuesRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const queuesRequestProperties: s.Shape<QueuesRequest> = {
  name: s.string(),
  slots: s.array(s.lazy(() => slotQueuesRequestInternalSchema)),
  timezone: s.optional(s.string()),
  channels: s.optional(s.array(s.lazy(() => channelQueuesRequestSchema))),
};

export const queuesRequestInternalSchema: Schema<QueuesRequest> = s.object<QueuesRequest>(
  queuesRequestProperties,
  { additionalProperties: s.json() },
);

export const queuesRequestSchema: Schema<QueuesRequest> = s.lazySchema(() =>
  s.object<QueuesRequest>(
    {
      ...queuesRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(255)),
      slots: s.array(s.lazy(() => slotQueuesRequestSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);

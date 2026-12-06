import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelQueuesRequest = {
  platform: string;
  /** Optional; platform-specific account ID */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelQueuesRequestSchema: Schema<ChannelQueuesRequest> = s.object<ChannelQueuesRequest>(
  {
    platform: s.string(),
    accountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

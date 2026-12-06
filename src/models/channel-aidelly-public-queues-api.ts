import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelAidellyPublicQueuesApi = {
  platform?: string;
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelAidellyPublicQueuesApiSchema: Schema<ChannelAidellyPublicQueuesApi> =
  s.object<ChannelAidellyPublicQueuesApi>(
    {
      platform: s.optional(s.string()),
      accountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

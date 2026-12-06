import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transformChannelSchema, type TransformChannel } from "./transform-channel.js";

export type ChannelDestinationPresetsRequest = {
  platform: string;
  accountId: string;
  transform?: TransformChannel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelDestinationPresetsRequestSchema: Schema<ChannelDestinationPresetsRequest> =
  s.object<ChannelDestinationPresetsRequest>(
    {
      platform: s.string(),
      accountId: s.string(),
      transform: s.optional(s.lazy(() => transformChannelSchema)),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelPreset = {
  platform?: string;
  accountId?: string;
  transform?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelPresetSchema: Schema<ChannelPreset> = s.object<ChannelPreset>(
  {
    platform: s.optional(s.string()),
    accountId: s.optional(s.string()),
    transform: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);

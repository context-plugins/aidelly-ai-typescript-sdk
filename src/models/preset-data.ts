import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelPresetSchema, type ChannelPreset } from "./channel-preset.js";

export type PresetData = {
  id?: string;
  name?: string;
  enabled?: boolean;
  channels?: ChannelPreset[];
  defaults?: Record<string, unknown>;
  lastAppliedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presetDataSchema: Schema<PresetData> = s.object<PresetData>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    channels: s.optional(s.array(s.lazy(() => channelPresetSchema))),
    defaults: s.optional(s.record(s.string(), s.unknown())),
    lastAppliedAt: s.optionalNullable(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

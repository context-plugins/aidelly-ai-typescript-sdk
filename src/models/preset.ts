import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";
import { defaultsSchema, type Defaults } from "./defaults.js";

export type Preset = {
  id?: string;
  name?: string;
  enabled?: boolean;
  channels?: Channel[];
  defaults?: Defaults;
  lastAppliedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presetSchema: Schema<Preset> = s.object<Preset>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    channels: s.optional(s.array(s.lazy(() => channelSchema))),
    defaults: s.optional(s.lazy(() => defaultsSchema)),
    lastAppliedAt: s.optionalNullable(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transformSchema, type Transform } from "./transform.js";

export type Channel = {
  platform?: string;
  accountId?: string;
  transform?: Transform;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelSchema: Schema<Channel> = s.object<Channel>(
  {
    platform: s.optional(s.string()),
    accountId: s.optional(s.string()),
    transform: s.optional(s.lazy(() => transformSchema)),
  },
  { additionalProperties: s.json() },
);

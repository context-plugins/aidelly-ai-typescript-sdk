import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DerivedPost = {
  platform?: string;
  accountId?: string;
  caption?: string;
  hashtags?: string[];
  link?: string;
  title?: string;
  mediaKind?: string;
  scheduledAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const derivedPostSchema: Schema<DerivedPost> = s.object<DerivedPost>(
  {
    platform: s.optional(s.string()),
    accountId: s.optional(s.string()),
    caption: s.optional(s.string()),
    hashtags: s.optional(s.array(s.string())),
    link: s.optional(s.string()),
    title: s.optional(s.string()),
    mediaKind: s.optional(s.string()),
    scheduledAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

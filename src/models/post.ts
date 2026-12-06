import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dmAutomationSchema, type DmAutomation } from "./dm-automation.js";

export type Post = {
  /** Unique client-side ID for deduping retries */
  clientId?: string;
  /** Social platform */
  platform?: string;
  /** Platform account ID */
  accountId?: string | null;
  /** ISO 8601 datetime with offset */
  scheduledAt?: Date;
  /** @default "UTC" */
  timezone?: string;
  title?: string;
  caption?: string;
  hashtags?: string[];
  mentions?: string[];
  mediaUrl?: string | null;
  contentType?: string;
  firstComment?: string | null;
  dmAutomation?: DmAutomation | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const postProperties: s.Shape<Post> = {
  clientId: s.optional(s.string()),
  platform: s.optional(s.string()),
  accountId: s.optionalNullable(s.string()),
  scheduledAt: s.optional(s.dateTime()),
  timezone: s.defaulted(s.string(), "UTC"),
  title: s.optional(s.string()),
  caption: s.optional(s.string()),
  hashtags: s.optional(s.array(s.string())),
  mentions: s.optional(s.array(s.string())),
  mediaUrl: s.optionalNullable(s.string()),
  contentType: s.optional(s.string()),
  firstComment: s.optionalNullable(s.string()),
  dmAutomation: s.optionalNullable(s.lazy(() => dmAutomationSchema)),
};

export const postInternalSchema: Schema<Post> = s.object<Post>(postProperties, {
  additionalProperties: s.json(),
});

export const postSchema: Schema<Post> = s.lazySchema(() =>
  s.object<Post>(
    {
      ...postProperties,
      title: s.optional(s.string().check(s.maxLength(300))),
      caption: s.optional(s.string().check(s.minLength(1), s.maxLength(10000))),
      hashtags: s.optional(s.array(s.string()).check(s.maxLength(30))),
      mentions: s.optional(s.array(s.string()).check(s.maxLength(30))),
      mediaUrl: s.optionalNullable(s.string().check(s.maxLength(2000))),
      contentType: s.optional(s.string().check(s.maxLength(40))),
      firstComment: s.optionalNullable(s.string().check(s.maxLength(2200))),
    },
    { additionalProperties: s.json() },
  ),
);

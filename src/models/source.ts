import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { MediaKind, mediaKindSchema } from "./media-kind.js";

export type Source = {
  platform: string;
  /** Optional platform account ID */
  accountId?: string;
  caption?: string;
  /** Optional hashtags in source post */
  hashtags?: string[];
  /** Optional link in post */
  link?: string;
  /** Optional title */
  title?: string;
  /** @default MediaKind.None */
  mediaKind?: MediaKind;
  /** Optional scheduled publish time */
  scheduledAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sourceProperties: s.Shape<Source> = {
  platform: s.string(),
  accountId: s.optional(s.string()),
  caption: s.optional(s.string()),
  hashtags: s.optional(s.array(s.string())),
  link: s.optional(s.string()),
  title: s.optional(s.string()),
  mediaKind: s.defaulted(mediaKindSchema, MediaKind.None),
  scheduledAt: s.optional(s.dateTime()),
};

export const sourceInternalSchema: Schema<Source> = s.object<Source>(sourceProperties, {
  additionalProperties: s.json(),
});

export const sourceSchema: Schema<Source> = s.lazySchema(() =>
  s.object<Source>(
    {
      ...sourceProperties,
      link: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

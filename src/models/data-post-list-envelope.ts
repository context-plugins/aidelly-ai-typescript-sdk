import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicPostSchema, type PublicPost } from "./public-post.js";

export type DataPostListEnvelope = {
  items?: PublicPost[];
  /** Number of items on this page. */
  count?: number;
  /** True when further pages are available. */
  hasMore?: boolean;
  /** Pass as `cursor` to fetch the next page. Null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPostListEnvelopeSchema: Schema<DataPostListEnvelope> = s.object<DataPostListEnvelope>(
  {
    items: s.optional(s.array(s.lazy(() => publicPostSchema))),
    count: s.optional(s.int()),
    hasMore: s.optional(s.boolean()),
    nextCursor: s.optionalNullable(s.string()),
    _keysMap: {
      hasMore: "has_more",
      nextCursor: "next_cursor",
    },
  },
  { additionalProperties: s.json() },
);

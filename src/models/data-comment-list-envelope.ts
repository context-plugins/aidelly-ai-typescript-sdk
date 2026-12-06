import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";

export type DataCommentListEnvelope = {
  comments?: Comment[];
  /** Cursor for fetching next page (null if at end) */
  nextCursor?: string | null;
  /** Whether more results are available */
  hasMore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataCommentListEnvelopeSchema: Schema<DataCommentListEnvelope> =
  s.object<DataCommentListEnvelope>(
    {
      comments: s.optional(s.array(s.lazy(() => commentSchema))),
      nextCursor: s.optionalNullable(s.string()),
      hasMore: s.optional(s.boolean()),
      _keysMap: {
        nextCursor: "next_cursor",
        hasMore: "has_more",
      },
    },
    { additionalProperties: s.json() },
  );

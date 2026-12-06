import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostsCommentsRequest = {
  /** Comment body text (@mentions are parsed automatically) */
  text: string;
  /** ID of parent comment for threaded replies */
  parentCommentId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const postsCommentsRequestProperties: s.Shape<PostsCommentsRequest> = {
  text: s.string(),
  parentCommentId: s.optionalNullable(s.string()),
  _keysMap: {
    parentCommentId: "parent_comment_id",
  },
};

export const postsCommentsRequestInternalSchema: Schema<PostsCommentsRequest> =
  s.object<PostsCommentsRequest>(postsCommentsRequestProperties, { additionalProperties: s.json() });

export const postsCommentsRequestSchema: Schema<PostsCommentsRequest> = s.lazySchema(() =>
  s.object<PostsCommentsRequest>(
    {
      ...postsCommentsRequestProperties,
      text: s.string().check(s.minLength(1), s.maxLength(10000)),
    },
    { additionalProperties: s.json() },
  ),
);

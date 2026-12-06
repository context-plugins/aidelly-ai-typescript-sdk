import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostsCommentsRequestUpdatePostComment = {
  /** Updated comment text */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const postsCommentsRequestUpdatePostCommentProperties: s.Shape<PostsCommentsRequestUpdatePostComment> = {
  text: s.string(),
};

export const postsCommentsRequestUpdatePostCommentInternalSchema: Schema<PostsCommentsRequestUpdatePostComment> =
  s.object<PostsCommentsRequestUpdatePostComment>(postsCommentsRequestUpdatePostCommentProperties, {
    additionalProperties: s.json(),
  });

export const postsCommentsRequestUpdatePostCommentSchema: Schema<PostsCommentsRequestUpdatePostComment> =
  s.lazySchema(() =>
    s.object<PostsCommentsRequestUpdatePostComment>(
      {
        ...postsCommentsRequestUpdatePostCommentProperties,
        text: s.string().check(s.minLength(1), s.maxLength(10000)),
      },
      { additionalProperties: s.json() },
    ),
  );

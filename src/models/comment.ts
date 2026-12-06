import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorSchema, type Author } from "./author.js";
import { mentionSchema, type Mention } from "./mention.js";

export type Comment = {
  /** Comment ID */
  id: string;
  /** ID of the post this comment is on */
  postId: string;
  /** ID of parent comment (for threaded replies) */
  parentCommentId?: string | null;
  /** Comment text content */
  body: string;
  author: Author;
  /** List of \@mentioned users (parsed from body) */
  mentions: Mention[];
  /** Comment creation timestamp */
  createdAt: Date;
  /** Comment last update timestamp */
  updatedAt: Date;
  /** When comment text was last edited (null if never edited) */
  editedAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentSchema: Schema<Comment> = s.object<Comment>(
  {
    id: s.string(),
    postId: s.string(),
    parentCommentId: s.optionalNullable(s.string()),
    body: s.string(),
    author: authorSchema,
    mentions: s.array(s.lazy(() => mentionSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    editedAt: s.optionalNullable(s.dateTime()),
    _keysMap: {
      postId: "post_id",
      parentCommentId: "parent_comment_id",
      createdAt: "created_at",
      updatedAt: "updated_at",
      editedAt: "edited_at",
    },
  },
  { additionalProperties: s.json() },
);

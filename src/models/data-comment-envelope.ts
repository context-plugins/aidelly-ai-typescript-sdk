import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";

export type DataCommentEnvelope = {
  comment?: Comment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataCommentEnvelopeSchema: Schema<DataCommentEnvelope> = s.object<DataCommentEnvelope>(
  {
    comment: s.optional(s.lazy(() => commentSchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCommentListEnvelopeSchema, type DataCommentListEnvelope } from "./data-comment-list-envelope.js";

export type CommentListEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataCommentListEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentListEnvelopeSchema: Schema<CommentListEnvelope> = s.object<CommentListEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataCommentListEnvelopeSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

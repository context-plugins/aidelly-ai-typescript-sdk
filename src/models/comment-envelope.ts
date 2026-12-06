import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCommentEnvelopeSchema, type DataCommentEnvelope } from "./data-comment-envelope.js";

export type CommentEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataCommentEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentEnvelopeSchema: Schema<CommentEnvelope> = s.object<CommentEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataCommentEnvelopeSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

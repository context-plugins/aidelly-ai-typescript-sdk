import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataPostListEnvelopeSchema, type DataPostListEnvelope } from "./data-post-list-envelope.js";

export type PostListEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataPostListEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postListEnvelopeSchema: Schema<PostListEnvelope> = s.object<PostListEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataPostListEnvelopeSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

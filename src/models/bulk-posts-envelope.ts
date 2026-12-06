import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataBulkPostsEnvelopeSchema, type DataBulkPostsEnvelope } from "./data-bulk-posts-envelope.js";

export type BulkPostsEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataBulkPostsEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkPostsEnvelopeSchema: Schema<BulkPostsEnvelope> = s.object<BulkPostsEnvelope>(
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataBulkPostsEnvelopeSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

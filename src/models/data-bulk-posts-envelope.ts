import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultSchema, type Result } from "./result.js";

export type DataBulkPostsEnvelope = {
  /** Number of posts accepted. */
  createdCount: number;
  /** Number of posts rejected. Non-zero implies HTTP 207. */
  failedCount: number;
  /** One entry per input post, in request order. Zip against the request array by `index`. */
  results: Result[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataBulkPostsEnvelopeSchema: Schema<DataBulkPostsEnvelope> = s.object<DataBulkPostsEnvelope>(
  {
    createdCount: s.int(),
    failedCount: s.int(),
    results: s.array(s.lazy(() => resultSchema)),
    _keysMap: {
      createdCount: "created_count",
      failedCount: "failed_count",
    },
  },
  { additionalProperties: s.json() },
);

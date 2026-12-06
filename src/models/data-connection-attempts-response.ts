import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attemptSchema, type Attempt } from "./attempt.js";

export type DataConnectionAttemptsResponse = {
  attempts?: Attempt[];
  count?: number;
  /** Whether another page exists after this one. */
  hasMore?: boolean;
  /** Opaque cursor for the next page; null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataConnectionAttemptsResponseSchema: Schema<DataConnectionAttemptsResponse> =
  s.object<DataConnectionAttemptsResponse>(
    {
      attempts: s.optional(s.array(s.lazy(() => attemptSchema))),
      count: s.optional(s.int()),
      hasMore: s.optional(s.boolean()),
      nextCursor: s.optionalNullable(s.string()),
      _keysMap: {
        hasMore: "has_more",
        nextCursor: "next_cursor",
      },
    },
    { additionalProperties: s.json() },
  );

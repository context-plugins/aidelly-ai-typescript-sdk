import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Pagination = {
  limit?: number;
  offset?: number;
  total?: number;
  hasNext?: boolean;
  hasPrev?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationSchema: Schema<Pagination> = s.object<Pagination>(
  {
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
    total: s.optional(s.int()),
    hasNext: s.optional(s.boolean()),
    hasPrev: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);

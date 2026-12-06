import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { reportSchema, type Report } from "./report.js";

export type DataAidellyPublicReportsApi = {
  reports?: Report[];
  pagination?: Pagination;
  /** Whether another page exists after this one. */
  hasMore?: boolean;
  /** Opaque cursor for the next page; null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicReportsApiSchema: Schema<DataAidellyPublicReportsApi> =
  s.object<DataAidellyPublicReportsApi>(
    {
      reports: s.optional(s.array(s.lazy(() => reportSchema))),
      pagination: s.optional(s.lazy(() => paginationSchema)),
      hasMore: s.optional(s.boolean()),
      nextCursor: s.optionalNullable(s.string()),
      _keysMap: {
        hasMore: "has_more",
        nextCursor: "next_cursor",
      },
    },
    { additionalProperties: s.json() },
  );

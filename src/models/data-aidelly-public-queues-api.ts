import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { queueInternalSchema, queueSchema, type Queue } from "./queue.js";

export type DataAidellyPublicQueuesApi = {
  queues?: Queue[];
  pagination?: Pagination;
  /** Whether another page exists after this one. */
  hasMore?: boolean;
  /** Opaque cursor for the next page; null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicQueuesApiProperties: s.Shape<DataAidellyPublicQueuesApi> = {
  queues: s.optional(s.array(s.lazy(() => queueInternalSchema))),
  pagination: s.optional(s.lazy(() => paginationSchema)),
  hasMore: s.optional(s.boolean()),
  nextCursor: s.optionalNullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const dataAidellyPublicQueuesApiInternalSchema: Schema<DataAidellyPublicQueuesApi> =
  s.object<DataAidellyPublicQueuesApi>(dataAidellyPublicQueuesApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicQueuesApiSchema: Schema<DataAidellyPublicQueuesApi> = s.lazySchema(() =>
  s.object<DataAidellyPublicQueuesApi>(
    {
      ...dataAidellyPublicQueuesApiProperties,
      queues: s.optional(s.array(s.lazy(() => queueSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

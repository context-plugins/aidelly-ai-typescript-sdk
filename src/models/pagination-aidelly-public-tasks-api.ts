import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationAidellyPublicTasksApi = {
  offset?: number;
  limit?: number;
  hasNext?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginationAidellyPublicTasksApiProperties: s.Shape<PaginationAidellyPublicTasksApi> = {
  offset: s.optional(s.int()),
  limit: s.optional(s.int()),
  hasNext: s.optional(s.boolean()),
  _keysMap: {
    hasNext: "has_next",
  },
};

export const paginationAidellyPublicTasksApiInternalSchema: Schema<PaginationAidellyPublicTasksApi> =
  s.object<PaginationAidellyPublicTasksApi>(paginationAidellyPublicTasksApiProperties, {
    additionalProperties: s.json(),
  });

export const paginationAidellyPublicTasksApiSchema: Schema<PaginationAidellyPublicTasksApi> = s.lazySchema(
  () =>
    s.object<PaginationAidellyPublicTasksApi>(
      {
        ...paginationAidellyPublicTasksApiProperties,
        offset: s.optional(s.int().check(s.gte(0))),
        limit: s.optional(s.int().check(s.gte(1), s.lte(200))),
      },
      { additionalProperties: s.json() },
    ),
);

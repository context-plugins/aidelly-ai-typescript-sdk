import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationAidellyPublicDraftsApi = {
  offset?: number;
  limit?: number;
  hasNext?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginationAidellyPublicDraftsApiProperties: s.Shape<PaginationAidellyPublicDraftsApi> = {
  offset: s.optional(s.int()),
  limit: s.optional(s.int()),
  hasNext: s.optional(s.boolean()),
  _keysMap: {
    hasNext: "has_next",
  },
};

export const paginationAidellyPublicDraftsApiInternalSchema: Schema<PaginationAidellyPublicDraftsApi> =
  s.object<PaginationAidellyPublicDraftsApi>(paginationAidellyPublicDraftsApiProperties, {
    additionalProperties: s.json(),
  });

export const paginationAidellyPublicDraftsApiSchema: Schema<PaginationAidellyPublicDraftsApi> = s.lazySchema(
  () =>
    s.object<PaginationAidellyPublicDraftsApi>(
      {
        ...paginationAidellyPublicDraftsApiProperties,
        offset: s.optional(s.int().check(s.gte(0))),
        limit: s.optional(s.int().check(s.gte(1), s.lte(100))),
      },
      { additionalProperties: s.json() },
    ),
);

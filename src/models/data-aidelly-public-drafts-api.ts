import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { draftInternalSchema, draftSchema, type Draft } from "./draft.js";
import {
  paginationAidellyPublicDraftsApiInternalSchema,
  paginationAidellyPublicDraftsApiSchema,
  type PaginationAidellyPublicDraftsApi,
} from "./pagination-aidelly-public-drafts-api.js";

export type DataAidellyPublicDraftsApi = {
  drafts?: Draft[];
  pagination?: PaginationAidellyPublicDraftsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicDraftsApiProperties: s.Shape<DataAidellyPublicDraftsApi> = {
  drafts: s.optional(s.array(s.lazy(() => draftInternalSchema))),
  pagination: s.optional(s.lazy(() => paginationAidellyPublicDraftsApiInternalSchema)),
};

export const dataAidellyPublicDraftsApiInternalSchema: Schema<DataAidellyPublicDraftsApi> =
  s.object<DataAidellyPublicDraftsApi>(dataAidellyPublicDraftsApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicDraftsApiSchema: Schema<DataAidellyPublicDraftsApi> = s.lazySchema(() =>
  s.object<DataAidellyPublicDraftsApi>(
    {
      ...dataAidellyPublicDraftsApiProperties,
      drafts: s.optional(s.array(s.lazy(() => draftSchema))),
      pagination: s.optional(s.lazy(() => paginationAidellyPublicDraftsApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

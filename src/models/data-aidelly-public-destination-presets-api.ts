import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { presetSchema, type Preset } from "./preset.js";

export type DataAidellyPublicDestinationPresetsApi = {
  presets?: Preset[];
  pagination?: Pagination;
  /** Whether another page exists after this one. */
  hasMore?: boolean;
  /** Opaque cursor for the next page; null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicDestinationPresetsApiSchema: Schema<DataAidellyPublicDestinationPresetsApi> =
  s.object<DataAidellyPublicDestinationPresetsApi>(
    {
      presets: s.optional(s.array(s.lazy(() => presetSchema))),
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

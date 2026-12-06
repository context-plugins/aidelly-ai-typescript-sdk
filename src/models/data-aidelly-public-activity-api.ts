import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activityEventSchema, type ActivityEvent } from "./activity-event.js";

export type DataAidellyPublicActivityApi = {
  events?: ActivityEvent[];
  /** True when further pages are available. */
  hasMore?: boolean;
  /** Pass as `cursor` to fetch the next page. Null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicActivityApiSchema: Schema<DataAidellyPublicActivityApi> =
  s.object<DataAidellyPublicActivityApi>(
    {
      events: s.optional(s.array(s.lazy(() => activityEventSchema))),
      hasMore: s.optional(s.boolean()),
      nextCursor: s.optionalNullable(s.string()),
      _keysMap: {
        hasMore: "has_more",
        nextCursor: "next_cursor",
      },
    },
    { additionalProperties: s.json() },
  );

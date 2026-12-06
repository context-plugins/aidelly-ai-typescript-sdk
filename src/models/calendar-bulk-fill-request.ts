import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postInternalSchema, postSchema, type Post } from "./post.js";

export type CalendarBulkFillRequest = {
  posts?: Post[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const calendarBulkFillRequestProperties: s.Shape<CalendarBulkFillRequest> = {
  posts: s.optional(s.array(s.lazy(() => postInternalSchema))),
};

export const calendarBulkFillRequestInternalSchema: Schema<CalendarBulkFillRequest> =
  s.object<CalendarBulkFillRequest>(calendarBulkFillRequestProperties, { additionalProperties: s.json() });

export const calendarBulkFillRequestSchema: Schema<CalendarBulkFillRequest> = s.lazySchema(() =>
  s.object<CalendarBulkFillRequest>(
    {
      ...calendarBulkFillRequestProperties,
      posts: s.optional(s.array(s.lazy(() => postSchema)).check(s.minLength(1), s.maxLength(200))),
    },
    { additionalProperties: s.json() },
  ),
);

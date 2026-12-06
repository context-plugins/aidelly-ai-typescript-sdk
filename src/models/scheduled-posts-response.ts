import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledPostInternalSchema, scheduledPostSchema, type ScheduledPost } from "./scheduled-post.js";

export type ScheduledPostsResponse = {
  success?: boolean;
  data?: ScheduledPost;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scheduledPostsResponseProperties: s.Shape<ScheduledPostsResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => scheduledPostInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const scheduledPostsResponseInternalSchema: Schema<ScheduledPostsResponse> =
  s.object<ScheduledPostsResponse>(scheduledPostsResponseProperties, { additionalProperties: s.json() });

export const scheduledPostsResponseSchema: Schema<ScheduledPostsResponse> = s.lazySchema(() =>
  s.object<ScheduledPostsResponse>(
    {
      ...scheduledPostsResponseProperties,
      data: s.optional(s.lazy(() => scheduledPostSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

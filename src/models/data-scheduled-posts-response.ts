import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledPostInternalSchema, scheduledPostSchema, type ScheduledPost } from "./scheduled-post.js";

export type DataScheduledPostsResponse = {
  post?: ScheduledPost;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataScheduledPostsResponseProperties: s.Shape<DataScheduledPostsResponse> = {
  post: s.optional(s.lazy(() => scheduledPostInternalSchema)),
};

export const dataScheduledPostsResponseInternalSchema: Schema<DataScheduledPostsResponse> =
  s.object<DataScheduledPostsResponse>(dataScheduledPostsResponseProperties, {
    additionalProperties: s.json(),
  });

export const dataScheduledPostsResponseSchema: Schema<DataScheduledPostsResponse> = s.lazySchema(() =>
  s.object<DataScheduledPostsResponse>(
    {
      ...dataScheduledPostsResponseProperties,
      post: s.optional(s.lazy(() => scheduledPostSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

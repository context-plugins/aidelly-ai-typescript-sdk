import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataScheduledPostsResponseInternalSchema,
  dataScheduledPostsResponseSchema,
  type DataScheduledPostsResponse,
} from "./data-scheduled-posts-response.js";

export type ScheduledPostsResponseUpdateScheduledPost = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataScheduledPostsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scheduledPostsResponseUpdateScheduledPostProperties: s.Shape<ScheduledPostsResponseUpdateScheduledPost> =
  {
    success: s.defaulted(s.literal(true), true),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataScheduledPostsResponseInternalSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  };

export const scheduledPostsResponseUpdateScheduledPostInternalSchema: Schema<ScheduledPostsResponseUpdateScheduledPost> =
  s.object<ScheduledPostsResponseUpdateScheduledPost>(scheduledPostsResponseUpdateScheduledPostProperties, {
    additionalProperties: s.json(),
  });

export const scheduledPostsResponseUpdateScheduledPostSchema: Schema<ScheduledPostsResponseUpdateScheduledPost> =
  s.lazySchema(() =>
    s.object<ScheduledPostsResponseUpdateScheduledPost>(
      {
        ...scheduledPostsResponseUpdateScheduledPostProperties,
        data: s.optional(s.lazy(() => dataScheduledPostsResponseSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

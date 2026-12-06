import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledPostDeleteResponseSchema,
  type ScheduledPostDeleteResponse,
} from "./scheduled-post-delete-response.js";

export type ScheduledPostsResponseCancelScheduledPost = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: ScheduledPostDeleteResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledPostsResponseCancelScheduledPostSchema: Schema<ScheduledPostsResponseCancelScheduledPost> =
  s.object<ScheduledPostsResponseCancelScheduledPost>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => scheduledPostDeleteResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

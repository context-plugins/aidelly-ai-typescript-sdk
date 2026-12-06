import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataPostsAnalyticsResponseSchema,
  type DataPostsAnalyticsResponse,
} from "./data-posts-analytics-response.js";

export type PostsAnalyticsResponse = {
  success?: boolean;
  data?: DataPostsAnalyticsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postsAnalyticsResponseSchema: Schema<PostsAnalyticsResponse> = s.object<PostsAnalyticsResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataPostsAnalyticsResponseSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

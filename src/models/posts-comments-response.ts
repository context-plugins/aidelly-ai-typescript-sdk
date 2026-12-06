import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataPostsCommentsResponseSchema,
  type DataPostsCommentsResponse,
} from "./data-posts-comments-response.js";

export type PostsCommentsResponse = {
  success?: boolean;
  data?: DataPostsCommentsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postsCommentsResponseSchema: Schema<PostsCommentsResponse> = s.object<PostsCommentsResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataPostsCommentsResponseSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

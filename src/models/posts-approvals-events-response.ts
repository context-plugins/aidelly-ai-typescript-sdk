import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataPostsApprovalsEventsResponseSchema,
  type DataPostsApprovalsEventsResponse,
} from "./data-posts-approvals-events-response.js";

export type PostsApprovalsEventsResponse = {
  success?: boolean;
  data?: DataPostsApprovalsEventsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postsApprovalsEventsResponseSchema: Schema<PostsApprovalsEventsResponse> =
  s.object<PostsApprovalsEventsResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataPostsApprovalsEventsResponseSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

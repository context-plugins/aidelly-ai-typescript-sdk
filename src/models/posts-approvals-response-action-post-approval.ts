import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataPostsApprovalsResponseSchema,
  type DataPostsApprovalsResponse,
} from "./data-posts-approvals-response.js";

export type PostsApprovalsResponseActionPostApproval = {
  success?: boolean;
  data?: DataPostsApprovalsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postsApprovalsResponseActionPostApprovalSchema: Schema<PostsApprovalsResponseActionPostApproval> =
  s.object<PostsApprovalsResponseActionPostApproval>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataPostsApprovalsResponseSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

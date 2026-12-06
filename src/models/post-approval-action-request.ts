import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAidellyPublicPostApprovalsApiSchema,
  type ActionAidellyPublicPostApprovalsApi,
} from "./action-aidelly-public-post-approvals-api.js";

export type PostApprovalActionRequest = {
  action: ActionAidellyPublicPostApprovalsApi;
  /** Required when actioning a single post. */
  postId?: string;
  /** Required when bulk-actioning multiple posts. */
  postIds?: string[];
  /** Optional. Stored as the rejection reason on `reject`. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postApprovalActionRequestSchema: Schema<PostApprovalActionRequest> =
  s.object<PostApprovalActionRequest>(
    {
      action: actionAidellyPublicPostApprovalsApiSchema,
      postId: s.optional(s.string()),
      postIds: s.optional(s.array(s.string())),
      comment: s.optional(s.string()),
      _keysMap: {
        postId: "post_id",
        postIds: "post_ids",
      },
    },
    { additionalProperties: s.json() },
  );

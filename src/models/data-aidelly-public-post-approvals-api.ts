import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pendingApprovalPostSchema, type PendingApprovalPost } from "./pending-approval-post.js";
import { viewerRoleSchema, type ViewerRole } from "./viewer-role.js";

export type DataAidellyPublicPostApprovalsApi = {
  posts?: PendingApprovalPost[];
  canReview?: boolean;
  viewerRole?: ViewerRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicPostApprovalsApiSchema: Schema<DataAidellyPublicPostApprovalsApi> =
  s.object<DataAidellyPublicPostApprovalsApi>(
    {
      posts: s.optional(s.array(s.lazy(() => pendingApprovalPostSchema))),
      canReview: s.optional(s.boolean()),
      viewerRole: s.optional(s.lazy(() => viewerRoleSchema)),
    },
    { additionalProperties: s.json() },
  );

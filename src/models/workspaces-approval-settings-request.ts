import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesApprovalSettingsRequest = {
  requireMemberApproval?: boolean;
  /** Hold posts created by the workspace owner for explicit owner approval. */
  requireOwnerReview?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesApprovalSettingsRequestSchema: Schema<WorkspacesApprovalSettingsRequest> =
  s.object<WorkspacesApprovalSettingsRequest>(
    {
      requireMemberApproval: s.optional(s.boolean()),
      requireOwnerReview: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

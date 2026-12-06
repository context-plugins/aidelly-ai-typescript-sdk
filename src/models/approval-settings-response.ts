import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApprovalSettingsResponse = {
  requireMemberApproval?: boolean;
  requireOwnerReview?: boolean;
  requiredApproverIds?: string[];
  approvalsDefaultTab?: string;
  canEdit?: boolean;
  canEditOwnerReview?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalSettingsResponseSchema: Schema<ApprovalSettingsResponse> =
  s.object<ApprovalSettingsResponse>(
    {
      requireMemberApproval: s.optional(s.boolean()),
      requireOwnerReview: s.optional(s.boolean()),
      requiredApproverIds: s.optional(s.array(s.string())),
      approvalsDefaultTab: s.optional(s.string()),
      canEdit: s.optional(s.boolean()),
      canEditOwnerReview: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

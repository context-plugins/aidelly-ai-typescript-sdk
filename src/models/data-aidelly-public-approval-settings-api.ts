import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAidellyPublicApprovalSettingsApi = {
  requireMemberApproval?: boolean;
  /** When true, posts created by the workspace owner wait for explicit owner approval. */
  requireOwnerReview?: boolean;
  canEdit?: boolean;
  canEditOwnerReview?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicApprovalSettingsApiSchema: Schema<DataAidellyPublicApprovalSettingsApi> =
  s.object<DataAidellyPublicApprovalSettingsApi>(
    {
      requireMemberApproval: s.optional(s.boolean()),
      requireOwnerReview: s.optional(s.boolean()),
      canEdit: s.optional(s.boolean()),
      canEditOwnerReview: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

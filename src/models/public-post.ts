import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalStatusSchema, type ApprovalStatus } from "./approval-status.js";
import { platformSchema, type Platform } from "./platform.js";
import { postStatusSchema, type PostStatus } from "./post-status.js";

export type PublicPost = {
  id?: string;
  /**
   * Supported platform identifier. `twitter` and `x` map to the same surface; responses always
   * normalize to `twitter`. `google_business` posts target a single Google Business Profile
   * location identified by `platform_specific.locationName`. `mastodon` accounts are per-instance —
   * the connected account carries its own `instance_url`.
   */
  platform?: Platform;
  accountId?: string | null;
  status?: PostStatus;
  scheduledAt?: Date;
  timezone?: string;
  providerPostId?: string | null;
  errorCode?: string | null;
  error?: string | null;
  /** Set when Team Approvals holds or records a decision on the post. */
  approvalStatus?: ApprovalStatus | null;
  submittedByUserId?: string | null;
  submittedForApprovalAt?: Date | null;
  /**
   * The reviewer's reason when the post was rejected or sent back for changes. When the API key's
   * user has the client role in the post's workspace, a reason written by a team reviewer (owner,
   * admin or member) is returned as null; a reason from a client reviewer or a client review link
   * is always returned.
   */
  rejectionReason?: string | null;
  content?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  createdAt?: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicPostSchema: Schema<PublicPost> = s.object<PublicPost>(
  {
    id: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformSchema)),
    accountId: s.optionalNullable(s.string()),
    status: s.optional(s.lazy(() => postStatusSchema)),
    scheduledAt: s.optional(s.dateTime()),
    timezone: s.optional(s.string()),
    providerPostId: s.optionalNullable(s.string()),
    errorCode: s.optionalNullable(s.string()),
    error: s.optionalNullable(s.string()),
    approvalStatus: s.optionalNullable(s.lazy(() => approvalStatusSchema)),
    submittedByUserId: s.optionalNullable(s.string()),
    submittedForApprovalAt: s.optionalNullable(s.dateTime()),
    rejectionReason: s.optionalNullable(s.string()),
    content: s.optional(s.record(s.string(), s.unknown())),
    metadata: s.optional(s.record(s.string(), s.unknown())),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      accountId: "account_id",
      scheduledAt: "scheduled_at",
      providerPostId: "provider_post_id",
      errorCode: "error_code",
      approvalStatus: "approval_status",
      submittedByUserId: "submitted_by_user_id",
      submittedForApprovalAt: "submitted_for_approval_at",
      rejectionReason: "rejection_reason",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);

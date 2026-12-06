import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledPostApprovalStatusSchema,
  type ScheduledPostApprovalStatus,
} from "./scheduled-post-approval-status.js";

export type PendingApprovalPost = {
  id: string;
  platform: string;
  accountId?: string | null;
  scheduledAt: Date;
  timezone?: string;
  approvalStatus: ScheduledPostApprovalStatus;
  submittedByUserId?: string | null;
  submittedForApprovalAt?: Date | null;
  rejectionReason?: string | null;
  payload?: Record<string, unknown>;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingApprovalPostSchema: Schema<PendingApprovalPost> = s.object<PendingApprovalPost>(
  {
    id: s.string(),
    platform: s.string(),
    accountId: s.optionalNullable(s.string()),
    scheduledAt: s.dateTime(),
    timezone: s.optional(s.string()),
    approvalStatus: scheduledPostApprovalStatusSchema,
    submittedByUserId: s.optionalNullable(s.string()),
    submittedForApprovalAt: s.optionalNullable(s.dateTime()),
    rejectionReason: s.optionalNullable(s.string()),
    payload: s.optional(s.record(s.string(), s.unknown())),
    createdAt: s.optional(s.dateTime()),
    _keysMap: {
      accountId: "account_id",
      scheduledAt: "scheduled_at",
      approvalStatus: "approval_status",
      submittedByUserId: "submitted_by_user_id",
      submittedForApprovalAt: "submitted_for_approval_at",
      rejectionReason: "rejection_reason",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);

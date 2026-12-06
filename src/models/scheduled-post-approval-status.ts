import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ScheduledPostApprovalStatus = {
  Pending: "pending",
  Approved: "approved",
  Rejected: "rejected",
} as const;
export type ScheduledPostApprovalStatus =
  | (typeof ScheduledPostApprovalStatus)[keyof typeof ScheduledPostApprovalStatus]
  | (string & {});

export const scheduledPostApprovalStatusSchema: EnumSchema<ScheduledPostApprovalStatus> =
  s.enumOf<ScheduledPostApprovalStatus>(ScheduledPostApprovalStatus);

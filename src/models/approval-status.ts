import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Set when Team Approvals holds or records a decision on the post. */
export const ApprovalStatus = {
  Pending: "pending",
  Approved: "approved",
  Rejected: "rejected",
} as const;
export type ApprovalStatus = (typeof ApprovalStatus)[keyof typeof ApprovalStatus] | (string & {});

export const approvalStatusSchema: EnumSchema<ApprovalStatus> = s.enumOf<ApprovalStatus>(ApprovalStatus);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusScheduledPost = {
  Scheduled: "scheduled",
  Publishing: "publishing",
  Published: "published",
  Failed: "failed",
  Cancelled: "cancelled",
  PendingApproval: "pending_approval",
} as const;
export type StatusScheduledPost =
  | (typeof StatusScheduledPost)[keyof typeof StatusScheduledPost]
  | (string & {});

export const statusScheduledPostSchema: EnumSchema<StatusScheduledPost> =
  s.enumOf<StatusScheduledPost>(StatusScheduledPost);

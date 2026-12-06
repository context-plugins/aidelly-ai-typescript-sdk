import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PostStatus = {
  Scheduled: "scheduled",
  Pending: "pending",
  Processing: "processing",
  Retry: "retry",
  Completed: "completed",
  Failed: "failed",
  Canceled: "canceled",
} as const;
export type PostStatus = (typeof PostStatus)[keyof typeof PostStatus] | (string & {});

export const postStatusSchema: EnumSchema<PostStatus> = s.enumOf<PostStatus>(PostStatus);

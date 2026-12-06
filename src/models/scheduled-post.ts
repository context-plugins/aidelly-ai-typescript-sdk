import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recycleEntryInternalSchema, recycleEntrySchema, type RecycleEntry } from "./recycle-entry.js";
import {
  scheduledPostApprovalStatusSchema,
  type ScheduledPostApprovalStatus,
} from "./scheduled-post-approval-status.js";
import { statusScheduledPostSchema, type StatusScheduledPost } from "./status-scheduled-post.js";

export type ScheduledPost = {
  id: string;
  platform: string;
  accountId?: string | null;
  scheduledAt: Date;
  timezone: string;
  status: StatusScheduledPost;
  approvalStatus?: ScheduledPostApprovalStatus;
  /** Set when this row is a recycle child of another post. */
  sourcePostId?: string | null;
  recycle?: RecycleEntry[];
  contentCampaignId?: string | null;
  payload?: Record<string, unknown>;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scheduledPostProperties: s.Shape<ScheduledPost> = {
  id: s.string(),
  platform: s.string(),
  accountId: s.optionalNullable(s.string()),
  scheduledAt: s.dateTime(),
  timezone: s.string(),
  status: statusScheduledPostSchema,
  approvalStatus: s.optional(s.lazy(() => scheduledPostApprovalStatusSchema)),
  sourcePostId: s.optionalNullable(s.string()),
  recycle: s.optional(s.array(s.lazy(() => recycleEntryInternalSchema))),
  contentCampaignId: s.optionalNullable(s.string()),
  payload: s.optional(s.record(s.string(), s.unknown())),
  createdAt: s.optional(s.dateTime()),
  _keysMap: {
    accountId: "account_id",
    scheduledAt: "scheduled_at",
    approvalStatus: "approval_status",
    sourcePostId: "source_post_id",
    contentCampaignId: "content_campaign_id",
    createdAt: "created_at",
  },
};

export const scheduledPostInternalSchema: Schema<ScheduledPost> = s.object<ScheduledPost>(
  scheduledPostProperties,
  { additionalProperties: s.json() },
);

export const scheduledPostSchema: Schema<ScheduledPost> = s.lazySchema(() =>
  s.object<ScheduledPost>(
    {
      ...scheduledPostProperties,
      recycle: s.optional(s.array(s.lazy(() => recycleEntrySchema)).check(s.maxLength(6))),
    },
    { additionalProperties: s.json() },
  ),
);

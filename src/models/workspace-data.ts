import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creditsSchema, type Credits } from "./credits.js";
import { failedItemSchema, type FailedItem } from "./failed-item.js";
import { nextScheduledPostSchema, type NextScheduledPost } from "./next-scheduled-post.js";
import { queueItemSchema, type QueueItem } from "./queue-item.js";

export type WorkspaceData = {
  id?: string;
  name?: string;
  slug?: string;
  logoUrl?: string | null;
  todaysQueueCount?: number;
  /** Failed posts in the last 24 hours. */
  failedRecentCount?: number;
  approvalsContentPending?: number;
  approvalsTeamPending?: number;
  creditsUsedMtd?: number;
  /** Up to 5 of today's scheduled posts. */
  queueItems?: QueueItem[];
  /** The next upcoming scheduled post (not bounded to today). */
  nextScheduledPost?: NextScheduledPost | null;
  /** Failed posts from the last 24 hours. */
  failedItems?: FailedItem[];
  inboxPendingCount?: number;
  inboxCommentsCount?: number;
  inboxDmsCount?: number;
  inboxCapExceeded?: boolean;
  credits?: Credits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceDataSchema: Schema<WorkspaceData> = s.object<WorkspaceData>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    slug: s.optional(s.string()),
    logoUrl: s.optionalNullable(s.string()),
    todaysQueueCount: s.optional(s.int()),
    failedRecentCount: s.optional(s.int()),
    approvalsContentPending: s.optional(s.int()),
    approvalsTeamPending: s.optional(s.int()),
    creditsUsedMtd: s.optional(s.int()),
    queueItems: s.optional(s.array(s.lazy(() => queueItemSchema))),
    nextScheduledPost: s.optionalNullable(s.lazy(() => nextScheduledPostSchema)),
    failedItems: s.optional(s.array(s.lazy(() => failedItemSchema))),
    inboxPendingCount: s.optional(s.int()),
    inboxCommentsCount: s.optional(s.int()),
    inboxDmsCount: s.optional(s.int()),
    inboxCapExceeded: s.optional(s.boolean()),
    credits: s.optional(s.lazy(() => creditsSchema)),
  },
  { additionalProperties: s.json() },
);

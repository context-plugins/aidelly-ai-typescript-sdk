import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Sums across all returned workspaces. */
export type Totals = {
  todaysQueueCount?: number;
  /** Failed posts in the last 24 hours. */
  failedRecentCount?: number;
  approvalsContentPending?: number;
  approvalsTeamPending?: number;
  inboxPendingCount?: number;
  /** Credits burned in the current UTC calendar month. */
  creditsUsedMtd?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const totalsSchema: Schema<Totals> = s.object<Totals>(
  {
    todaysQueueCount: s.optional(s.int()),
    failedRecentCount: s.optional(s.int()),
    approvalsContentPending: s.optional(s.int()),
    approvalsTeamPending: s.optional(s.int()),
    inboxPendingCount: s.optional(s.int()),
    creditsUsedMtd: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

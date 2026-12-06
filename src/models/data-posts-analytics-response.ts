import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dailySeriesSchema, type DailySeries } from "./daily-series.js";
import { metricsSchema, type Metrics } from "./metrics.js";

export type DataPostsAnalyticsResponse = {
  postId?: string;
  /** Social platform (twitter, instagram, linkedin, etc.) */
  platform?: string;
  /** Platform-specific post ID; null if not yet published */
  providerPostId?: string | null;
  /** Aggregate metrics (null if post not published) */
  metrics?: Metrics | null;
  /** Timestamp of last analytics sync */
  lastSyncedAt?: Date | null;
  /** Daily breakdown (only if granularity=daily and from/to provided) */
  dailySeries?: DailySeries[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPostsAnalyticsResponseSchema: Schema<DataPostsAnalyticsResponse> =
  s.object<DataPostsAnalyticsResponse>(
    {
      postId: s.optional(s.string()),
      platform: s.optional(s.string()),
      providerPostId: s.optionalNullable(s.string()),
      metrics: s.optionalNullable(s.lazy(() => metricsSchema)),
      lastSyncedAt: s.optionalNullable(s.dateTime()),
      dailySeries: s.optional(s.array(s.lazy(() => dailySeriesSchema))),
      _keysMap: {
        postId: "post_id",
        providerPostId: "provider_post_id",
        lastSyncedAt: "last_synced_at",
        dailySeries: "daily_series",
      },
    },
    { additionalProperties: s.json() },
  );

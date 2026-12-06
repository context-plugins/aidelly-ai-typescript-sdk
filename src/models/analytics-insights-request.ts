import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyticsInsightsRequest = {
  /** Platforms to analyze for insights. */
  platforms?: string[];
  /** If true, force regeneration even if insights exist. */
  regenerate?: boolean;
  /**
   * Opt in to the AI period coach: patterns across the period's posts (what to repeat, change, and
   * test next). Costs 12 AI credits per run, charged to the API key's user. Default false keeps the
   * free rule-based insights. Needs enough published posts; with too little data, or while the
   * coach is not enabled, the response is the rule-based insights plus `coachUnavailable` and
   * nothing is charged.
   *
   * @default false
   */
  coach?: boolean;
  /**
   * Coach only. First day (YYYY-MM-DD). Defaults to 30 days before date_to; the range is at most 90
   * days.
   */
  dateFrom?: string;
  /** Coach only. Last day (YYYY-MM-DD, not in the future). Defaults to today (UTC). */
  dateTo?: string;
  /**
   * Coach only. Limit the coach to one platform (e.g. instagram, x). When omitted and `platforms`
   * has exactly one entry, that entry is used; otherwise the coach runs across all platforms.
   */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsInsightsRequestSchema: Schema<AnalyticsInsightsRequest> =
  s.object<AnalyticsInsightsRequest>(
    {
      platforms: s.optional(s.array(s.string())),
      regenerate: s.optional(s.boolean()),
      coach: s.defaulted(s.boolean(), false),
      dateFrom: s.optional(s.dateOnly()),
      dateTo: s.optional(s.dateOnly()),
      platform: s.optional(s.string()),
      _keysMap: {
        dateFrom: "date_from",
        dateTo: "date_to",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type AnalyticsInsightsRequestUpdateAnalyticsInsight = {
  /** ID of the insight to act upon. */
  insightId?: string;
  /** Action to perform. */
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsInsightsRequestUpdateAnalyticsInsightSchema: Schema<AnalyticsInsightsRequestUpdateAnalyticsInsight> =
  s.object<AnalyticsInsightsRequestUpdateAnalyticsInsight>(
    {
      insightId: s.optional(s.string()),
      action: s.optional(s.lazy(() => actionSchema)),
    },
    { additionalProperties: s.json() },
  );

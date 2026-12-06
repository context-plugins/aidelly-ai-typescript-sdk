import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Section = {
  Summary: "summary",
  PlatformBreakdown: "platform_breakdown",
  TopPosts: "top_posts",
  PeriodComparison: "period_comparison",
  Insights: "insights",
  Commentary: "commentary",
  Trend: "trend",
} as const;
export type Section = (typeof Section)[keyof typeof Section] | (string & {});

export const sectionSchema: EnumSchema<Section> = s.enumOf<Section>(Section);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DailySeries = {
  date?: string;
  views?: number | null;
  impressions?: number | null;
  likes?: number | null;
  comments?: number | null;
  shares?: number | null;
  saves?: number | null;
  clicks?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dailySeriesSchema: Schema<DailySeries> = s.object<DailySeries>(
  {
    date: s.optional(s.dateOnly()),
    views: s.optionalNullable(s.int()),
    impressions: s.optionalNullable(s.int()),
    likes: s.optionalNullable(s.int()),
    comments: s.optionalNullable(s.int()),
    shares: s.optionalNullable(s.int()),
    saves: s.optionalNullable(s.int()),
    clicks: s.optionalNullable(s.int()),
  },
  { additionalProperties: s.json() },
);

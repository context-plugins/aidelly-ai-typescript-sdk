import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Aggregate metrics (null if post not published) */
export type Metrics = {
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

export const metricsSchema: Schema<Metrics> = s.object<Metrics>(
  {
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

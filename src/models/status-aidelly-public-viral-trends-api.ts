import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAidellyPublicViralTrendsApi = {
  New: "new",
  Saved: "saved",
  Curated: "curated",
  Dismissed: "dismissed",
  Active: "active",
} as const;
export type StatusAidellyPublicViralTrendsApi =
  | (typeof StatusAidellyPublicViralTrendsApi)[keyof typeof StatusAidellyPublicViralTrendsApi]
  | (string & {});

export const statusAidellyPublicViralTrendsApiSchema: EnumSchema<StatusAidellyPublicViralTrendsApi> =
  s.enumOf<StatusAidellyPublicViralTrendsApi>(StatusAidellyPublicViralTrendsApi);

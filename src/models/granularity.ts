import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional granularity for daily metrics breakdown */
export const Granularity = {
  Daily: "daily",
} as const;
export type Granularity = (typeof Granularity)[keyof typeof Granularity] | (string & {});

export const granularitySchema: EnumSchema<Granularity> = s.enumOf<Granularity>(Granularity);

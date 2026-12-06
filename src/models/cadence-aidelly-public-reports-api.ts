import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Schedule frequency */
export const CadenceAidellyPublicReportsApi = {
  Daily: "daily",
  Weekly: "weekly",
  Biweekly: "biweekly",
  Monthly: "monthly",
} as const;
export type CadenceAidellyPublicReportsApi =
  | (typeof CadenceAidellyPublicReportsApi)[keyof typeof CadenceAidellyPublicReportsApi]
  | (string & {});

export const cadenceAidellyPublicReportsApiSchema: EnumSchema<CadenceAidellyPublicReportsApi> =
  s.enumOf<CadenceAidellyPublicReportsApi>(CadenceAidellyPublicReportsApi);

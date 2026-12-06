import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Generation status (API-created reports are ready) */
export const StatusAidellyPublicReportsApi = {
  Draft: "draft",
  Queued: "queued",
  Generating: "generating",
  Ready: "ready",
  Failed: "failed",
} as const;
export type StatusAidellyPublicReportsApi =
  | (typeof StatusAidellyPublicReportsApi)[keyof typeof StatusAidellyPublicReportsApi]
  | (string & {});

export const statusAidellyPublicReportsApiSchema: EnumSchema<StatusAidellyPublicReportsApi> =
  s.enumOf<StatusAidellyPublicReportsApi>(StatusAidellyPublicReportsApi);

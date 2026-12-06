import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ModeAidellyPublicReportLinksApi = {
  Snapshot: "snapshot",
  Live: "live",
} as const;
export type ModeAidellyPublicReportLinksApi =
  | (typeof ModeAidellyPublicReportLinksApi)[keyof typeof ModeAidellyPublicReportLinksApi]
  | (string & {});

export const modeAidellyPublicReportLinksApiSchema: EnumSchema<ModeAidellyPublicReportLinksApi> =
  s.enumOf<ModeAidellyPublicReportLinksApi>(ModeAidellyPublicReportLinksApi);

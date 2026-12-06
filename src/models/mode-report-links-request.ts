import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** snapshot for static link, live for auto-updating */
export const ModeReportLinksRequest = {
  Snapshot: "snapshot",
  Live: "live",
} as const;
export type ModeReportLinksRequest =
  | (typeof ModeReportLinksRequest)[keyof typeof ModeReportLinksRequest]
  | (string & {});

export const modeReportLinksRequestSchema: EnumSchema<ModeReportLinksRequest> =
  s.enumOf<ModeReportLinksRequest>(ModeReportLinksRequest);

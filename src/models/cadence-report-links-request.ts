import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Required for live mode; update frequency */
export const CadenceReportLinksRequest = {
  Weekly: "weekly",
  Monthly: "monthly",
} as const;
export type CadenceReportLinksRequest =
  | (typeof CadenceReportLinksRequest)[keyof typeof CadenceReportLinksRequest]
  | (string & {});

export const cadenceReportLinksRequestSchema: EnumSchema<CadenceReportLinksRequest> =
  s.enumOf<CadenceReportLinksRequest>(CadenceReportLinksRequest);

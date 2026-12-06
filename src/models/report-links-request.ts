import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cadenceReportLinksRequestSchema,
  type CadenceReportLinksRequest,
} from "./cadence-report-links-request.js";
import { ModeReportLinksRequest, modeReportLinksRequestSchema } from "./mode-report-links-request.js";

export type ReportLinksRequest = {
  /** UUID of the report to share */
  reportId: string;
  /** snapshot for static link, live for auto-updating @default ModeReportLinksRequest.Snapshot */
  mode?: ModeReportLinksRequest;
  /** Required for live mode; update frequency */
  cadence?: CadenceReportLinksRequest | null;
  /** Optional expiration timestamp in ISO 8601 format */
  expiresAt?: Date | null;
  /** Optional password to protect the share link */
  password?: string | null;
  /** Optional report template to use for rendering */
  templateId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportLinksRequestProperties: s.Shape<ReportLinksRequest> = {
  reportId: s.string(),
  mode: s.defaulted(modeReportLinksRequestSchema, ModeReportLinksRequest.Snapshot),
  cadence: s.optionalNullable(s.lazy(() => cadenceReportLinksRequestSchema)),
  expiresAt: s.optionalNullable(s.dateTime()),
  password: s.optionalNullable(s.string()),
  templateId: s.optionalNullable(s.string()),
  _keysMap: {
    reportId: "report_id",
    expiresAt: "expires_at",
    templateId: "template_id",
  },
};

export const reportLinksRequestInternalSchema: Schema<ReportLinksRequest> = s.object<ReportLinksRequest>(
  reportLinksRequestProperties,
  { additionalProperties: s.json() },
);

export const reportLinksRequestSchema: Schema<ReportLinksRequest> = s.lazySchema(() =>
  s.object<ReportLinksRequest>(
    {
      ...reportLinksRequestProperties,
      password: s.optionalNullable(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);

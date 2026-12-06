import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cadenceSchema, type Cadence } from "./cadence.js";
import {
  modeAidellyPublicReportLinksApiSchema,
  type ModeAidellyPublicReportLinksApi,
} from "./mode-aidelly-public-report-links-api.js";

export type ReportLinkData = {
  id?: string;
  reportId?: string;
  mode?: ModeAidellyPublicReportLinksApi;
  cadence?: Cadence | null;
  templateId?: string | null;
  url?: string;
  hasPassword?: boolean;
  expiresAt?: Date | null;
  viewCount?: number;
  lastViewedAt?: Date | null;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportLinkDataProperties: s.Shape<ReportLinkData> = {
  id: s.optional(s.string()),
  reportId: s.optional(s.string()),
  mode: s.optional(s.lazy(() => modeAidellyPublicReportLinksApiSchema)),
  cadence: s.optionalNullable(s.lazy(() => cadenceSchema)),
  templateId: s.optionalNullable(s.string()),
  url: s.optional(s.string()),
  hasPassword: s.optional(s.boolean()),
  expiresAt: s.optionalNullable(s.dateTime()),
  viewCount: s.optional(s.int()),
  lastViewedAt: s.optionalNullable(s.dateTime()),
  createdAt: s.optional(s.dateTime()),
  _keysMap: {
    reportId: "report_id",
    templateId: "template_id",
    hasPassword: "has_password",
    expiresAt: "expires_at",
    viewCount: "view_count",
    lastViewedAt: "last_viewed_at",
    createdAt: "created_at",
  },
};

export const reportLinkDataInternalSchema: Schema<ReportLinkData> = s.object<ReportLinkData>(
  reportLinkDataProperties,
  { additionalProperties: s.json() },
);

export const reportLinkDataSchema: Schema<ReportLinkData> = s.lazySchema(() =>
  s.object<ReportLinkData>(
    {
      ...reportLinkDataProperties,
      url: s.optional(s.string().check(s.url())),
      viewCount: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataReportLinksResponseInternalSchema,
  dataReportLinksResponseSchema,
  type DataReportLinksResponse,
} from "./data-report-links-response.js";

export type ReportLinksResponseCreateReportLink = {
  success?: boolean;
  data?: DataReportLinksResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportLinksResponseCreateReportLinkProperties: s.Shape<ReportLinksResponseCreateReportLink> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataReportLinksResponseInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const reportLinksResponseCreateReportLinkInternalSchema: Schema<ReportLinksResponseCreateReportLink> =
  s.object<ReportLinksResponseCreateReportLink>(reportLinksResponseCreateReportLinkProperties, {
    additionalProperties: s.json(),
  });

export const reportLinksResponseCreateReportLinkSchema: Schema<ReportLinksResponseCreateReportLink> =
  s.lazySchema(() =>
    s.object<ReportLinksResponseCreateReportLink>(
      {
        ...reportLinksResponseCreateReportLinkProperties,
        data: s.optional(s.lazy(() => dataReportLinksResponseSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

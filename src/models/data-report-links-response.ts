import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reportLinkDataInternalSchema,
  reportLinkDataSchema,
  type ReportLinkData,
} from "./report-link-data.js";

export type DataReportLinksResponse = {
  reportLink?: ReportLinkData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataReportLinksResponseProperties: s.Shape<DataReportLinksResponse> = {
  reportLink: s.optional(s.lazy(() => reportLinkDataInternalSchema)),
  _keysMap: {
    reportLink: "report_link",
  },
};

export const dataReportLinksResponseInternalSchema: Schema<DataReportLinksResponse> =
  s.object<DataReportLinksResponse>(dataReportLinksResponseProperties, { additionalProperties: s.json() });

export const dataReportLinksResponseSchema: Schema<DataReportLinksResponse> = s.lazySchema(() =>
  s.object<DataReportLinksResponse>(
    {
      ...dataReportLinksResponseProperties,
      reportLink: s.optional(s.lazy(() => reportLinkDataSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

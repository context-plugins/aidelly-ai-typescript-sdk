import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportLinkInternalSchema, reportLinkSchema, type ReportLink } from "./report-link.js";

export type DataAidellyPublicReportLinksApi = {
  reportLinks?: ReportLink[];
  /** Whether another page exists after this one. */
  hasMore?: boolean;
  /** Opaque cursor for the next page; null on the last page. */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicReportLinksApiProperties: s.Shape<DataAidellyPublicReportLinksApi> = {
  reportLinks: s.optional(s.array(s.lazy(() => reportLinkInternalSchema))),
  hasMore: s.optional(s.boolean()),
  nextCursor: s.optionalNullable(s.string()),
  _keysMap: {
    reportLinks: "report_links",
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const dataAidellyPublicReportLinksApiInternalSchema: Schema<DataAidellyPublicReportLinksApi> =
  s.object<DataAidellyPublicReportLinksApi>(dataAidellyPublicReportLinksApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicReportLinksApiSchema: Schema<DataAidellyPublicReportLinksApi> = s.lazySchema(
  () =>
    s.object<DataAidellyPublicReportLinksApi>(
      {
        ...dataAidellyPublicReportLinksApiProperties,
        reportLinks: s.optional(s.array(s.lazy(() => reportLinkSchema))),
      },
      { additionalProperties: s.json() },
    ),
);

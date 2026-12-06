import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicReportLinksApiInternalSchema,
  dataAidellyPublicReportLinksApiSchema,
  type DataAidellyPublicReportLinksApi,
} from "./data-aidelly-public-report-links-api.js";

export type ReportLinksResponse = {
  success?: boolean;
  data?: DataAidellyPublicReportLinksApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportLinksResponseProperties: s.Shape<ReportLinksResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataAidellyPublicReportLinksApiInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const reportLinksResponseInternalSchema: Schema<ReportLinksResponse> = s.object<ReportLinksResponse>(
  reportLinksResponseProperties,
  { additionalProperties: s.json() },
);

export const reportLinksResponseSchema: Schema<ReportLinksResponse> = s.lazySchema(() =>
  s.object<ReportLinksResponse>(
    {
      ...reportLinksResponseProperties,
      data: s.optional(s.lazy(() => dataAidellyPublicReportLinksApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

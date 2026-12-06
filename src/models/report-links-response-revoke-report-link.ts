import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportLinksResponseRevokeReportLink = {
  success?: boolean;
  data?: Record<string, unknown>;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportLinksResponseRevokeReportLinkSchema: Schema<ReportLinksResponseRevokeReportLink> =
  s.object<ReportLinksResponseRevokeReportLink>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.record(s.string(), s.unknown())),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

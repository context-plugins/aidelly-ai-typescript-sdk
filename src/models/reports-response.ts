import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicReportsApiSchema,
  type DataAidellyPublicReportsApi,
} from "./data-aidelly-public-reports-api.js";

export type ReportsResponse = {
  success?: boolean;
  data?: DataAidellyPublicReportsApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportsResponseSchema: Schema<ReportsResponse> = s.object<ReportsResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataAidellyPublicReportsApiSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

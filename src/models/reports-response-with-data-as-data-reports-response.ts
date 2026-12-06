import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataReportsResponseSchema, type DataReportsResponse } from "./data-reports-response.js";

export type ReportsResponseWithDataAsDataReportsResponse = {
  success?: boolean;
  data?: DataReportsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportsResponseWithDataAsDataReportsResponseSchema: Schema<ReportsResponseWithDataAsDataReportsResponse> =
  s.object<ReportsResponseWithDataAsDataReportsResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataReportsResponseSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

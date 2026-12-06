import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataReportsSchedulesResponseInternalSchema,
  dataReportsSchedulesResponseSchema,
  type DataReportsSchedulesResponse,
} from "./data-reports-schedules-response.js";

export type ReportsSchedulesResponse = {
  success?: boolean;
  data?: DataReportsSchedulesResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsSchedulesResponseProperties: s.Shape<ReportsSchedulesResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataReportsSchedulesResponseInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const reportsSchedulesResponseInternalSchema: Schema<ReportsSchedulesResponse> =
  s.object<ReportsSchedulesResponse>(reportsSchedulesResponseProperties, { additionalProperties: s.json() });

export const reportsSchedulesResponseSchema: Schema<ReportsSchedulesResponse> = s.lazySchema(() =>
  s.object<ReportsSchedulesResponse>(
    {
      ...reportsSchedulesResponseProperties,
      data: s.optional(s.lazy(() => dataReportsSchedulesResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

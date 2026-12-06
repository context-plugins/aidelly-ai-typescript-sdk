import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataWithScheduleInternalSchema,
  dataWithScheduleSchema,
  type DataWithSchedule,
} from "./data-with-schedule.js";

export type ReportsSchedulesResponseUpdateReportSchedule = {
  success?: boolean;
  data?: DataWithSchedule;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsSchedulesResponseUpdateReportScheduleProperties: s.Shape<ReportsSchedulesResponseUpdateReportSchedule> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataWithScheduleInternalSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  };

export const reportsSchedulesResponseUpdateReportScheduleInternalSchema: Schema<ReportsSchedulesResponseUpdateReportSchedule> =
  s.object<ReportsSchedulesResponseUpdateReportSchedule>(
    reportsSchedulesResponseUpdateReportScheduleProperties,
    { additionalProperties: s.json() },
  );

export const reportsSchedulesResponseUpdateReportScheduleSchema: Schema<ReportsSchedulesResponseUpdateReportSchedule> =
  s.lazySchema(() =>
    s.object<ReportsSchedulesResponseUpdateReportSchedule>(
      {
        ...reportsSchedulesResponseUpdateReportScheduleProperties,
        data: s.optional(s.lazy(() => dataWithScheduleSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataWithScheduleInternalSchema,
  dataWithScheduleSchema,
  type DataWithSchedule,
} from "./data-with-schedule.js";

export type ReportsSchedulesResponseCreateReportSchedule = {
  success?: boolean;
  data?: DataWithSchedule;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsSchedulesResponseCreateReportScheduleProperties: s.Shape<ReportsSchedulesResponseCreateReportSchedule> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataWithScheduleInternalSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  };

export const reportsSchedulesResponseCreateReportScheduleInternalSchema: Schema<ReportsSchedulesResponseCreateReportSchedule> =
  s.object<ReportsSchedulesResponseCreateReportSchedule>(
    reportsSchedulesResponseCreateReportScheduleProperties,
    { additionalProperties: s.json() },
  );

export const reportsSchedulesResponseCreateReportScheduleSchema: Schema<ReportsSchedulesResponseCreateReportSchedule> =
  s.lazySchema(() =>
    s.object<ReportsSchedulesResponseCreateReportSchedule>(
      {
        ...reportsSchedulesResponseCreateReportScheduleProperties,
        data: s.optional(s.lazy(() => dataWithScheduleSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

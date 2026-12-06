import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataWithScheduleInternalSchema,
  dataWithScheduleSchema,
  type DataWithSchedule,
} from "./data-with-schedule.js";

export type ReportsSchedulesResponseGetReportSchedule = {
  success?: boolean;
  data?: DataWithSchedule;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsSchedulesResponseGetReportScheduleProperties: s.Shape<ReportsSchedulesResponseGetReportSchedule> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataWithScheduleInternalSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  };

export const reportsSchedulesResponseGetReportScheduleInternalSchema: Schema<ReportsSchedulesResponseGetReportSchedule> =
  s.object<ReportsSchedulesResponseGetReportSchedule>(reportsSchedulesResponseGetReportScheduleProperties, {
    additionalProperties: s.json(),
  });

export const reportsSchedulesResponseGetReportScheduleSchema: Schema<ReportsSchedulesResponseGetReportSchedule> =
  s.lazySchema(() =>
    s.object<ReportsSchedulesResponseGetReportSchedule>(
      {
        ...reportsSchedulesResponseGetReportScheduleProperties,
        data: s.optional(s.lazy(() => dataWithScheduleSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

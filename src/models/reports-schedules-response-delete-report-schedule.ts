import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataWithScheduleInternalSchema,
  dataWithScheduleSchema,
  type DataWithSchedule,
} from "./data-with-schedule.js";

export type ReportsSchedulesResponseDeleteReportSchedule = {
  success?: boolean;
  data?: DataWithSchedule;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsSchedulesResponseDeleteReportScheduleProperties: s.Shape<ReportsSchedulesResponseDeleteReportSchedule> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataWithScheduleInternalSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  };

export const reportsSchedulesResponseDeleteReportScheduleInternalSchema: Schema<ReportsSchedulesResponseDeleteReportSchedule> =
  s.object<ReportsSchedulesResponseDeleteReportSchedule>(
    reportsSchedulesResponseDeleteReportScheduleProperties,
    { additionalProperties: s.json() },
  );

export const reportsSchedulesResponseDeleteReportScheduleSchema: Schema<ReportsSchedulesResponseDeleteReportSchedule> =
  s.lazySchema(() =>
    s.object<ReportsSchedulesResponseDeleteReportSchedule>(
      {
        ...reportsSchedulesResponseDeleteReportScheduleProperties,
        data: s.optional(s.lazy(() => dataWithScheduleSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cadenceReportsSchedulesRequestSchema,
  type CadenceReportsSchedulesRequest,
} from "./cadence-reports-schedules-request.js";

/** At least one field must be provided. */
export type ReportsSchedulesRequestUpdateReportSchedule = {
  cadence?: CadenceReportsSchedulesRequest;
  recipientEmails?: string[];
  nextRunAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsSchedulesRequestUpdateReportScheduleProperties: s.Shape<ReportsSchedulesRequestUpdateReportSchedule> =
  {
    cadence: s.optional(s.lazy(() => cadenceReportsSchedulesRequestSchema)),
    recipientEmails: s.optional(s.array(s.string())),
    nextRunAt: s.optional(s.dateTime()),
    _keysMap: {
      recipientEmails: "recipient_emails",
      nextRunAt: "next_run_at",
    },
  };

export const reportsSchedulesRequestUpdateReportScheduleInternalSchema: Schema<ReportsSchedulesRequestUpdateReportSchedule> =
  s.object<ReportsSchedulesRequestUpdateReportSchedule>(
    reportsSchedulesRequestUpdateReportScheduleProperties,
    { additionalProperties: s.json() },
  );

export const reportsSchedulesRequestUpdateReportScheduleSchema: Schema<ReportsSchedulesRequestUpdateReportSchedule> =
  s.lazySchema(() =>
    s.object<ReportsSchedulesRequestUpdateReportSchedule>(
      {
        ...reportsSchedulesRequestUpdateReportScheduleProperties,
        recipientEmails: s.optional(
          s.array(s.string().check(s.email())).check(s.minLength(1), s.maxLength(20)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

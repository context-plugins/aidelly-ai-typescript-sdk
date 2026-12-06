import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cadenceReportsSchedulesRequestSchema,
  type CadenceReportsSchedulesRequest,
} from "./cadence-reports-schedules-request.js";

export type ReportsSchedulesRequest = {
  reportId: string;
  cadence: CadenceReportsSchedulesRequest;
  recipientEmails: string[];
  /** ISO 8601 datetime. If omitted, auto-calculated based on cadence. */
  nextRunAt?: Date;
  /**
   * Schedule name, unique per workspace. Defaults to the seed report's title; a duplicate name
   * returns 409 PUBLIC_API_SCHEDULE_NAME_CONFLICT.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsSchedulesRequestProperties: s.Shape<ReportsSchedulesRequest> = {
  reportId: s.string(),
  cadence: cadenceReportsSchedulesRequestSchema,
  recipientEmails: s.array(s.string()),
  nextRunAt: s.optional(s.dateTime()),
  name: s.optional(s.string()),
  _keysMap: {
    reportId: "report_id",
    recipientEmails: "recipient_emails",
    nextRunAt: "next_run_at",
  },
};

export const reportsSchedulesRequestInternalSchema: Schema<ReportsSchedulesRequest> =
  s.object<ReportsSchedulesRequest>(reportsSchedulesRequestProperties, { additionalProperties: s.json() });

export const reportsSchedulesRequestSchema: Schema<ReportsSchedulesRequest> = s.lazySchema(() =>
  s.object<ReportsSchedulesRequest>(
    {
      ...reportsSchedulesRequestProperties,
      recipientEmails: s.array(s.string().check(s.email())).check(s.minLength(1), s.maxLength(20)),
    },
    { additionalProperties: s.json() },
  ),
);

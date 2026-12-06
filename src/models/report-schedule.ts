import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cadenceAidellyPublicReportsApiSchema,
  type CadenceAidellyPublicReportsApi,
} from "./cadence-aidelly-public-reports-api.js";

export type ReportSchedule = {
  id: string;
  /**
   * Schedule name, unique per workspace (seeded from the source report's title unless overridden at
   * creation)
   */
  name: string;
  /** Report template the schedule renders with, if any */
  templateId?: string | null;
  /** Report section identifiers (copied from the seed report) */
  sections?: string[] | null;
  /** Commentary copied from the seed report */
  commentary?: string | null;
  /** ISO 8601 datetime of the last completed send */
  lastRunAt?: Date | null;
  /** Schedule frequency */
  cadence: CadenceAidellyPublicReportsApi;
  /** List of email addresses to send reports to */
  recipientEmails: string[];
  /** ISO 8601 datetime of next scheduled send */
  nextRunAt: Date;
  /** Whether this schedule is active (false means soft-deleted) */
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportScheduleProperties: s.Shape<ReportSchedule> = {
  id: s.string(),
  name: s.string(),
  templateId: s.optionalNullable(s.string()),
  sections: s.optionalNullable(s.array(s.string())),
  commentary: s.optionalNullable(s.string()),
  lastRunAt: s.optionalNullable(s.dateTime()),
  cadence: cadenceAidellyPublicReportsApiSchema,
  recipientEmails: s.array(s.string()),
  nextRunAt: s.dateTime(),
  active: s.boolean(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    templateId: "template_id",
    lastRunAt: "last_run_at",
    recipientEmails: "recipient_emails",
    nextRunAt: "next_run_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const reportScheduleInternalSchema: Schema<ReportSchedule> = s.object<ReportSchedule>(
  reportScheduleProperties,
  { additionalProperties: s.json() },
);

export const reportScheduleSchema: Schema<ReportSchedule> = s.lazySchema(() =>
  s.object<ReportSchedule>(
    {
      ...reportScheduleProperties,
      recipientEmails: s.array(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);

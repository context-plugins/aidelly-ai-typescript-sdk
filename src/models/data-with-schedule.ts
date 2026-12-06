import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reportScheduleInternalSchema,
  reportScheduleSchema,
  type ReportSchedule,
} from "./report-schedule.js";

export type DataWithSchedule = {
  schedule?: ReportSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataWithScheduleProperties: s.Shape<DataWithSchedule> = {
  schedule: s.optional(s.lazy(() => reportScheduleInternalSchema)),
};

export const dataWithScheduleInternalSchema: Schema<DataWithSchedule> = s.object<DataWithSchedule>(
  dataWithScheduleProperties,
  { additionalProperties: s.json() },
);

export const dataWithScheduleSchema: Schema<DataWithSchedule> = s.lazySchema(() =>
  s.object<DataWithSchedule>(
    {
      ...dataWithScheduleProperties,
      schedule: s.optional(s.lazy(() => reportScheduleSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

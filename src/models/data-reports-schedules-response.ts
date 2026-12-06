import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import {
  reportScheduleInternalSchema,
  reportScheduleSchema,
  type ReportSchedule,
} from "./report-schedule.js";

export type DataReportsSchedulesResponse = {
  schedules?: ReportSchedule[];
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataReportsSchedulesResponseProperties: s.Shape<DataReportsSchedulesResponse> = {
  schedules: s.optional(s.array(s.lazy(() => reportScheduleInternalSchema))),
  pagination: s.optional(s.lazy(() => paginationSchema)),
};

export const dataReportsSchedulesResponseInternalSchema: Schema<DataReportsSchedulesResponse> =
  s.object<DataReportsSchedulesResponse>(dataReportsSchedulesResponseProperties, {
    additionalProperties: s.json(),
  });

export const dataReportsSchedulesResponseSchema: Schema<DataReportsSchedulesResponse> = s.lazySchema(() =>
  s.object<DataReportsSchedulesResponse>(
    {
      ...dataReportsSchedulesResponseProperties,
      schedules: s.optional(s.array(s.lazy(() => reportScheduleSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

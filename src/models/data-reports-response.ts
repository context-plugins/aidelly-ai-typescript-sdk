import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportSchema, type Report } from "./report.js";

export type DataReportsResponse = {
  report?: Report;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataReportsResponseSchema: Schema<DataReportsResponse> = s.object<DataReportsResponse>(
  {
    report: s.optional(s.lazy(() => reportSchema)),
  },
  { additionalProperties: s.json() },
);

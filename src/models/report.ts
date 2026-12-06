import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAidellyPublicReportsApiSchema,
  type StatusAidellyPublicReportsApi,
} from "./status-aidelly-public-reports-api.js";

export type Report = {
  id: string;
  /** Report name */
  title: string;
  /** Start date for analytics (ISO 8601) */
  dateRangeStart: string;
  /** End date for analytics (ISO 8601) */
  dateRangeEnd: string;
  /** Generated report snapshot with metrics and visualizations */
  snapshot?: Record<string, unknown> | null;
  /** Report section identifiers included in the snapshot */
  sections?: string[] | null;
  /** Free-form commentary attached to the report */
  commentary?: string | null;
  /** Generation status (API-created reports are ready) */
  status?: StatusAidellyPublicReportsApi;
  /** When the snapshot was generated */
  generatedAt?: Date | null;
  /** Template the report was created from, if any */
  templateId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportSchema: Schema<Report> = s.object<Report>(
  {
    id: s.string(),
    title: s.string(),
    dateRangeStart: s.dateOnly(),
    dateRangeEnd: s.dateOnly(),
    snapshot: s.optionalNullable(s.record(s.string(), s.unknown())),
    sections: s.optionalNullable(s.array(s.string())),
    commentary: s.optionalNullable(s.string()),
    status: s.optional(s.lazy(() => statusAidellyPublicReportsApiSchema)),
    generatedAt: s.optionalNullable(s.dateTime()),
    templateId: s.optionalNullable(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    _keysMap: {
      dateRangeStart: "date_range_start",
      dateRangeEnd: "date_range_end",
      generatedAt: "generated_at",
      templateId: "template_id",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sectionSchema, type Section } from "./section.js";

export type ReportsRequest = {
  title: string;
  dateRangeStart: string;
  dateRangeEnd: string;
  sections?: Section[];
  commentary?: string;
  templateId?: string;
  /** @default false */
  includeComparison?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportsRequestProperties: s.Shape<ReportsRequest> = {
  title: s.string(),
  dateRangeStart: s.dateOnly(),
  dateRangeEnd: s.dateOnly(),
  sections: s.optional(s.array(s.lazy(() => sectionSchema))),
  commentary: s.optional(s.string()),
  templateId: s.optional(s.string()),
  includeComparison: s.defaulted(s.boolean(), false),
};

export const reportsRequestInternalSchema: Schema<ReportsRequest> = s.object<ReportsRequest>(
  reportsRequestProperties,
  { additionalProperties: s.json() },
);

export const reportsRequestSchema: Schema<ReportsRequest> = s.lazySchema(() =>
  s.object<ReportsRequest>(
    {
      ...reportsRequestProperties,
      title: s.string().check(s.minLength(1), s.maxLength(120)),
      commentary: s.optional(s.string().check(s.maxLength(4000))),
    },
    { additionalProperties: s.json() },
  ),
);

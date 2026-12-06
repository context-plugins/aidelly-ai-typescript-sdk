import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repurposeJobStatusSchema, type RepurposeJobStatus } from "./repurpose-job-status.js";
import { repurposeMediumSchema, type RepurposeMedium } from "./repurpose-medium.js";
import { repurposeSourceTypeSchema, type RepurposeSourceType } from "./repurpose-source-type.js";

export type RepurposeJob = {
  id: string;
  sourceType: RepurposeSourceType;
  sourceRef?: string | null;
  sourceTitle?: string | null;
  /** Only present on single-job GET responses. */
  sourceText?: string | null;
  /** Only present on single-job GET responses. */
  sourceBrief?: string | null;
  medium: RepurposeMedium;
  shape: string;
  /** Generated output payload (shape depends on medium/shape rule). */
  output?: unknown;
  status: RepurposeJobStatus;
  estimatedCredits?: number | null;
  chargedCredits?: number | null;
  error?: string | null;
  createdAt: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repurposeJobSchema: Schema<RepurposeJob> = s.object<RepurposeJob>(
  {
    id: s.string(),
    sourceType: repurposeSourceTypeSchema,
    sourceRef: s.optionalNullable(s.string()),
    sourceTitle: s.optionalNullable(s.string()),
    sourceText: s.optionalNullable(s.string()),
    sourceBrief: s.optionalNullable(s.string()),
    medium: repurposeMediumSchema,
    shape: s.string(),
    output: s.optional(s.unknown()),
    status: repurposeJobStatusSchema,
    estimatedCredits: s.optionalNullable(s.int()),
    chargedCredits: s.optionalNullable(s.int()),
    error: s.optionalNullable(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      sourceType: "source_type",
      sourceRef: "source_ref",
      sourceTitle: "source_title",
      sourceText: "source_text",
      sourceBrief: "source_brief",
      estimatedCredits: "estimated_credits",
      chargedCredits: "charged_credits",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RepurposeSourceType = {
  Url: "url",
  Youtube: "youtube",
  Pdf: "pdf",
  AidellyDraft: "aidelly_draft",
  AidellyScheduled: "aidelly_scheduled",
  RawText: "raw_text",
} as const;
export type RepurposeSourceType =
  | (typeof RepurposeSourceType)[keyof typeof RepurposeSourceType]
  | (string & {});

export const repurposeSourceTypeSchema: EnumSchema<RepurposeSourceType> =
  s.enumOf<RepurposeSourceType>(RepurposeSourceType);

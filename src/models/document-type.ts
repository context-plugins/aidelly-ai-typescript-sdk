import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DocumentType = {
  BrandGuidelines: "brand_guidelines",
  Logo: "logo",
  Template: "template",
  Presentation: "presentation",
  Report: "report",
  Contract: "contract",
  MediaKit: "media_kit",
  StyleGuide: "style_guide",
  ContentCalendar: "content_calendar",
  Other: "other",
} as const;
export type DocumentType = (typeof DocumentType)[keyof typeof DocumentType] | (string & {});

export const documentTypeSchema: EnumSchema<DocumentType> = s.enumOf<DocumentType>(DocumentType);

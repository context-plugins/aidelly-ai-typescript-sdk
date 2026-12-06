import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DocumentTypeVariantQhcmno = {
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
export type DocumentTypeVariantQhcmno =
  | (typeof DocumentTypeVariantQhcmno)[keyof typeof DocumentTypeVariantQhcmno]
  | (string & {});

export const documentTypeVariantQhcmnoSchema: EnumSchema<DocumentTypeVariantQhcmno> =
  s.enumOf<DocumentTypeVariantQhcmno>(DocumentTypeVariantQhcmno);

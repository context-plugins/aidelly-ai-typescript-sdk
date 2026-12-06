import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Font file format (woff2, woff, ttf, or otf). */
export const LogoTextFontFormatWhiteLabelRequest = {
  Woff2: "woff2",
  Woff: "woff",
  Ttf: "ttf",
  Otf: "otf",
} as const;
export type LogoTextFontFormatWhiteLabelRequest =
  | (typeof LogoTextFontFormatWhiteLabelRequest)[keyof typeof LogoTextFontFormatWhiteLabelRequest]
  | (string & {});

export const logoTextFontFormatWhiteLabelRequestSchema: EnumSchema<LogoTextFontFormatWhiteLabelRequest> =
  s.enumOf<LogoTextFontFormatWhiteLabelRequest>(LogoTextFontFormatWhiteLabelRequest);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Font file format. */
export const LogoTextFontFormat = {
  Woff2: "woff2",
  Woff: "woff",
  Ttf: "ttf",
  Otf: "otf",
} as const;
export type LogoTextFontFormat = (typeof LogoTextFontFormat)[keyof typeof LogoTextFontFormat] | (string & {});

export const logoTextFontFormatSchema: EnumSchema<LogoTextFontFormat> =
  s.enumOf<LogoTextFontFormat>(LogoTextFontFormat);

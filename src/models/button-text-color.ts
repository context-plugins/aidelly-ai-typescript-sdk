import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Text/icon color override for brand-colored buttons. */
export const ButtonTextColor = {
  Auto: "auto",
  Light: "light",
  Dark: "dark",
} as const;
export type ButtonTextColor = (typeof ButtonTextColor)[keyof typeof ButtonTextColor] | (string & {});

export const buttonTextColorSchema: EnumSchema<ButtonTextColor> = s.enumOf<ButtonTextColor>(ButtonTextColor);

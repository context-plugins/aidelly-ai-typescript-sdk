import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Text/icon color on brand-colored buttons. 'auto' derives from luminance. */
export const ButtonTextColorWhiteLabelRequest = {
  Auto: "auto",
  Light: "light",
  Dark: "dark",
} as const;
export type ButtonTextColorWhiteLabelRequest =
  | (typeof ButtonTextColorWhiteLabelRequest)[keyof typeof ButtonTextColorWhiteLabelRequest]
  | (string & {});

export const buttonTextColorWhiteLabelRequestSchema: EnumSchema<ButtonTextColorWhiteLabelRequest> =
  s.enumOf<ButtonTextColorWhiteLabelRequest>(ButtonTextColorWhiteLabelRequest);

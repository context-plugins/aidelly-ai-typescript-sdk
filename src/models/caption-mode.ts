import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CaptionMode = {
  Inherit: "inherit",
  CustomTemplate: "custom_template",
} as const;
export type CaptionMode = (typeof CaptionMode)[keyof typeof CaptionMode] | (string & {});

export const captionModeSchema: EnumSchema<CaptionMode> = s.enumOf<CaptionMode>(CaptionMode);

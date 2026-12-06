import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Minutes to wait after the main publish before posting the comment. Fully honored on scheduled
 * posts (Inngest sleep); best-effort on immediate publishes.
 */
export const DelayMinutes = {
  _0: 0,
  _5: 5,
  _30: 30,
  _60: 60,
  _360: 360,
  _1440: 1440,
} as const;
export type DelayMinutes = (typeof DelayMinutes)[keyof typeof DelayMinutes] | (number & {});

export const delayMinutesSchema: EnumSchema<DelayMinutes> = s.enumOf<DelayMinutes>(DelayMinutes);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XRateLimitPlan = {
  Launch: "launch",
  Scale: "scale",
  Agency: "agency",
  Fallback: "fallback",
} as const;
export type XRateLimitPlan = (typeof XRateLimitPlan)[keyof typeof XRateLimitPlan] | (string & {});

export const xRateLimitPlanSchema: EnumSchema<XRateLimitPlan> = s.enumOf<XRateLimitPlan>(XRateLimitPlan);

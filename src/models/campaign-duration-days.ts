import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CampaignDurationDays = {
  _7: 7,
  _14: 14,
  _21: 21,
  _30: 30,
} as const;
export type CampaignDurationDays =
  | (typeof CampaignDurationDays)[keyof typeof CampaignDurationDays]
  | (number & {});

export const campaignDurationDaysSchema: EnumSchema<CampaignDurationDays> =
  s.enumOf<CampaignDurationDays>(CampaignDurationDays);

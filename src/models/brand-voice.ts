import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BrandVoice = {
  Professional: "professional",
  Friendly: "friendly",
  Casual: "casual",
  Authoritative: "authoritative",
  Playful: "playful",
} as const;
export type BrandVoice = (typeof BrandVoice)[keyof typeof BrandVoice] | (string & {});

export const brandVoiceSchema: EnumSchema<BrandVoice> = s.enumOf<BrandVoice>(BrandVoice);

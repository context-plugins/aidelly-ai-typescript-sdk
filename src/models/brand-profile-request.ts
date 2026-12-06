import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandVoiceSchema, type BrandVoice } from "./brand-voice.js";

export type BrandProfileRequest = {
  businessName?: string;
  website?: string;
  industry?: string;
  position?: string;
  contactEmail?: string;
  primaryColor?: string;
  secondaryColor?: string;
  brandVoice?: BrandVoice;
  goals?: string[];
  writingStyle?: string;
  targetAudience?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const brandProfileRequestProperties: s.Shape<BrandProfileRequest> = {
  businessName: s.optional(s.string()),
  website: s.optional(s.string()),
  industry: s.optional(s.string()),
  position: s.optional(s.string()),
  contactEmail: s.optional(s.string()),
  primaryColor: s.optional(s.string()),
  secondaryColor: s.optional(s.string()),
  brandVoice: s.optional(s.lazy(() => brandVoiceSchema)),
  goals: s.optional(s.array(s.string())),
  writingStyle: s.optional(s.string()),
  targetAudience: s.optional(s.string()),
  _keysMap: {
    businessName: "business_name",
    contactEmail: "contact_email",
    primaryColor: "primary_color",
    secondaryColor: "secondary_color",
    brandVoice: "brand_voice",
    writingStyle: "writing_style",
    targetAudience: "target_audience",
  },
};

export const brandProfileRequestInternalSchema: Schema<BrandProfileRequest> = s.object<BrandProfileRequest>(
  brandProfileRequestProperties,
  { additionalProperties: s.json() },
);

export const brandProfileRequestSchema: Schema<BrandProfileRequest> = s.lazySchema(() =>
  s.object<BrandProfileRequest>(
    {
      ...brandProfileRequestProperties,
      businessName: s.optional(s.string().check(s.maxLength(200))),
      website: s.optional(s.string().check(s.maxLength(500), s.url())),
      industry: s.optional(s.string().check(s.maxLength(100))),
      position: s.optional(s.string().check(s.maxLength(200))),
      contactEmail: s.optional(s.string().check(s.maxLength(320), s.email())),
      primaryColor: s.optional(s.string().check(s.pattern("^#[0-9A-Fa-f]{6}$"))),
      secondaryColor: s.optional(s.string().check(s.pattern("^#[0-9A-Fa-f]{6}$"))),
      goals: s.optional(s.array(s.string().check(s.maxLength(120))).check(s.maxLength(20))),
      writingStyle: s.optional(s.string().check(s.maxLength(1000))),
      targetAudience: s.optional(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);

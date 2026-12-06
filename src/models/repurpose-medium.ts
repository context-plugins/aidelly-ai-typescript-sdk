import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RepurposeMedium = {
  Twitter: "twitter",
  Instagram: "instagram",
  Linkedin: "linkedin",
  Tiktok: "tiktok",
  Youtube: "youtube",
  Pinterest: "pinterest",
  Threads: "threads",
  Facebook: "facebook",
  SubstackNewsletter: "substack_newsletter",
  SubstackNote: "substack_note",
  RedditThread: "reddit_thread",
  Newsletter: "newsletter",
  Email: "email",
  Podcast: "podcast",
  LeadResource: "lead_resource",
  CaseStudy: "case_study",
  Bluesky: "bluesky",
  Mastodon: "mastodon",
  GoogleBusiness: "google_business",
} as const;
export type RepurposeMedium = (typeof RepurposeMedium)[keyof typeof RepurposeMedium] | (string & {});

export const repurposeMediumSchema: EnumSchema<RepurposeMedium> = s.enumOf<RepurposeMedium>(RepurposeMedium);

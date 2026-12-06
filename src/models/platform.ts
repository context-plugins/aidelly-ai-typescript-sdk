import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Supported platform identifier. `twitter` and `x` map to the same surface; responses always
 * normalize to `twitter`. `google_business` posts target a single Google Business Profile location
 * identified by `platform_specific.locationName`. `mastodon` accounts are per-instance — the
 * connected account carries its own `instance_url`.
 */
export const Platform = {
  Facebook: "facebook",
  Instagram: "instagram",
  Linkedin: "linkedin",
  Twitter: "twitter",
  Bluesky: "bluesky",
  Threads: "threads",
  Pinterest: "pinterest",
  Youtube: "youtube",
  Tiktok: "tiktok",
  GoogleBusiness: "google_business",
  Mastodon: "mastodon",
} as const;
export type Platform = (typeof Platform)[keyof typeof Platform] | (string & {});

export const platformSchema: EnumSchema<Platform> = s.enumOf<Platform>(Platform);

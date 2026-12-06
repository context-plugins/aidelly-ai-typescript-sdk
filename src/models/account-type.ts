import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * - `personal` — personal user account (LinkedIn personal, TikTok, Twitter, YouTube, Bluesky,
 *   Threads, Pinterest)
 * - `page` — Facebook Page
 * - `business` — Instagram Business account
 * - `company` — LinkedIn Company page
 * - `organization` — Reserved for legacy LinkedIn organizations
 * - `location` — Google Business Profile location
 */
export const AccountType = {
  Personal: "personal",
  Page: "page",
  Business: "business",
  Company: "company",
  Organization: "organization",
  Location: "location",
} as const;
export type AccountType = (typeof AccountType)[keyof typeof AccountType] | (string & {});

export const accountTypeSchema: EnumSchema<AccountType> = s.enumOf<AccountType>(AccountType);

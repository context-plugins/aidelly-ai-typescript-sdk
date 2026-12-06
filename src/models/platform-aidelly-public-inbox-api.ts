import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional. Derived from the selected account when omitted. */
export const PlatformAidellyPublicInboxApi = {
  Instagram: "instagram",
  Facebook: "facebook",
} as const;
export type PlatformAidellyPublicInboxApi =
  | (typeof PlatformAidellyPublicInboxApi)[keyof typeof PlatformAidellyPublicInboxApi]
  | (string & {});

export const platformAidellyPublicInboxApiSchema: EnumSchema<PlatformAidellyPublicInboxApi> =
  s.enumOf<PlatformAidellyPublicInboxApi>(PlatformAidellyPublicInboxApi);

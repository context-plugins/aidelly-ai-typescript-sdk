import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional. Checked against the selected account rather than stored directly. */
export const PlatformInboxAutomationsRequest = {
  Instagram: "instagram",
  Facebook: "facebook",
} as const;
export type PlatformInboxAutomationsRequest =
  | (typeof PlatformInboxAutomationsRequest)[keyof typeof PlatformInboxAutomationsRequest]
  | (string & {});

export const platformInboxAutomationsRequestSchema: EnumSchema<PlatformInboxAutomationsRequest> =
  s.enumOf<PlatformInboxAutomationsRequest>(PlatformInboxAutomationsRequest);

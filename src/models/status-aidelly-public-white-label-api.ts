import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Domain verification status. */
export const StatusAidellyPublicWhiteLabelApi = {
  PendingDns: "pending_dns",
  Verifying: "verifying",
  Verified: "verified",
  Live: "live",
  Failed: "failed",
} as const;
export type StatusAidellyPublicWhiteLabelApi =
  | (typeof StatusAidellyPublicWhiteLabelApi)[keyof typeof StatusAidellyPublicWhiteLabelApi]
  | (string & {});

export const statusAidellyPublicWhiteLabelApiSchema: EnumSchema<StatusAidellyPublicWhiteLabelApi> =
  s.enumOf<StatusAidellyPublicWhiteLabelApi>(StatusAidellyPublicWhiteLabelApi);

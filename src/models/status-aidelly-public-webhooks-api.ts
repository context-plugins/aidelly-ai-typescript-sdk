import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAidellyPublicWebhooksApi = {
  Pending: "pending",
  Delivered: "delivered",
  Failed: "failed",
  DeadLetter: "dead_letter",
} as const;
export type StatusAidellyPublicWebhooksApi =
  | (typeof StatusAidellyPublicWebhooksApi)[keyof typeof StatusAidellyPublicWebhooksApi]
  | (string & {});

export const statusAidellyPublicWebhooksApiSchema: EnumSchema<StatusAidellyPublicWebhooksApi> =
  s.enumOf<StatusAidellyPublicWebhooksApi>(StatusAidellyPublicWebhooksApi);

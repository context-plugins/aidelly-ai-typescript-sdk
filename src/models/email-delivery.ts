import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EmailDelivery = {
  Queued: "queued",
  Skipped: "skipped",
} as const;
export type EmailDelivery = (typeof EmailDelivery)[keyof typeof EmailDelivery] | (string & {});

export const emailDeliverySchema: EnumSchema<EmailDelivery> = s.enumOf<EmailDelivery>(EmailDelivery);

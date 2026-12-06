import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventType = {
  Submitted: "submitted",
  Approved: "approved",
  Rejected: "rejected",
  ReturnedToDraft: "returned_to_draft",
  Commented: "commented",
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType] | (string & {});

export const eventTypeSchema: EnumSchema<EventType> = s.enumOf<EventType>(EventType);

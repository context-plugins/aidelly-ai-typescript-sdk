import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Event = {
  PostCreated: "post.created",
  PostScheduled: "post.scheduled",
  PostPublished: "post.published",
  PostFailed: "post.failed",
  PostCanceled: "post.canceled",
  InboxItemCreated: "inbox.item.created",
  InboxLeadCaptured: "inbox.lead.captured",
} as const;
export type Event = (typeof Event)[keyof typeof Event] | (string & {});

export const eventSchema: EnumSchema<Event> = s.enumOf<Event>(Event);

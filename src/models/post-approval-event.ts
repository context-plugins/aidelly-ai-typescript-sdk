import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTypeSchema, type EventType } from "./event-type.js";

export type PostApprovalEvent = {
  id: string;
  postId: string;
  actorUserId?: string | null;
  eventType: EventType;
  comment?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postApprovalEventSchema: Schema<PostApprovalEvent> = s.object<PostApprovalEvent>(
  {
    id: s.string(),
    postId: s.string(),
    actorUserId: s.optionalNullable(s.string()),
    eventType: eventTypeSchema,
    comment: s.optionalNullable(s.string()),
    metadata: s.optional(s.record(s.string(), s.unknown())),
    createdAt: s.dateTime(),
    _keysMap: {
      postId: "post_id",
      actorUserId: "actor_user_id",
      eventType: "event_type",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorTypeSchema, type ActorType } from "./actor-type.js";

export type ActivityEvent = {
  /** Event ID. */
  id: number;
  /** Action that occurred (e.g., "post_created", "member_added"). */
  action: string;
  /** Type of actor that performed the action. */
  actorType: ActorType;
  /** ID of the actor (user UUID if actor_type is "user", null otherwise). */
  actorId: string | null;
  /** Type of entity targeted by the action (e.g., "post", "member"). */
  targetType?: string | null;
  /** ID of the entity targeted by the action. */
  targetId?: string | null;
  /** ISO 8601 timestamp when the action occurred. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activityEventSchema: Schema<ActivityEvent> = s.object<ActivityEvent>(
  {
    id: s.int(),
    action: s.string(),
    actorType: actorTypeSchema,
    actorId: s.nullable(s.string()),
    targetType: s.optionalNullable(s.string()),
    targetId: s.optionalNullable(s.string()),
    createdAt: s.dateTime(),
    _keysMap: {
      actorType: "actor_type",
      actorId: "actor_id",
      targetType: "target_type",
      targetId: "target_id",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);

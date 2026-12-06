import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideaOriginSchema, type IdeaOrigin } from "./idea-origin.js";
import { ideaStatusSchema, type IdeaStatus } from "./idea-status.js";

export type Idea = {
  id: string;
  workspaceId: string;
  createdByUserId?: string | null;
  title: string | null;
  tags: string[];
  pinned: boolean;
  status: IdeaStatus;
  /** How the idea was started. */
  origin: IdeaOrigin;
  seedTopic?: string | null;
  createdAt: Date;
  updatedAt: Date;
  lastActivityAt: Date;
  archivedAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ideaProperties: s.Shape<Idea> = {
  id: s.string(),
  workspaceId: s.string(),
  createdByUserId: s.optionalNullable(s.string()),
  title: s.nullable(s.string()),
  tags: s.array(s.string()),
  pinned: s.boolean(),
  status: ideaStatusSchema,
  origin: ideaOriginSchema,
  seedTopic: s.optionalNullable(s.string()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  lastActivityAt: s.dateTime(),
  archivedAt: s.optionalNullable(s.dateTime()),
  _keysMap: {
    workspaceId: "workspace_id",
    createdByUserId: "created_by_user_id",
    seedTopic: "seed_topic",
    createdAt: "created_at",
    updatedAt: "updated_at",
    lastActivityAt: "last_activity_at",
    archivedAt: "archived_at",
  },
};

export const ideaInternalSchema: Schema<Idea> = s.object<Idea>(ideaProperties, {
  additionalProperties: s.json(),
});

export const ideaSchema: Schema<Idea> = s.lazySchema(() =>
  s.object<Idea>(
    {
      ...ideaProperties,
      title: s.nullable(s.string().check(s.maxLength(200))),
      tags: s.array(s.string().check(s.maxLength(40))),
    },
    { additionalProperties: s.json() },
  ),
);

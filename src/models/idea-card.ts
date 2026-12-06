import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideaOriginSchema, type IdeaOrigin } from "./idea-origin.js";
import { ideaStatusSchema, type IdeaStatus } from "./idea-status.js";

export type IdeaCard = {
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
  /** Total entries (text + audio) on this idea. */
  entryCount: number;
  /** First ~280 chars of the most recent entry, for the card body. */
  preview: string;
  /** True when at least one entry is an audio note. */
  hasAudio: boolean;
  /** Number of polished outputs the idea has produced. */
  polishCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ideaCardProperties: s.Shape<IdeaCard> = {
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
  entryCount: s.int(),
  preview: s.string(),
  hasAudio: s.boolean(),
  polishCount: s.int(),
  _keysMap: {
    workspaceId: "workspace_id",
    createdByUserId: "created_by_user_id",
    seedTopic: "seed_topic",
    createdAt: "created_at",
    updatedAt: "updated_at",
    lastActivityAt: "last_activity_at",
    archivedAt: "archived_at",
    entryCount: "entry_count",
    hasAudio: "has_audio",
    polishCount: "polish_count",
  },
};

export const ideaCardInternalSchema: Schema<IdeaCard> = s.object<IdeaCard>(ideaCardProperties, {
  additionalProperties: s.json(),
});

export const ideaCardSchema: Schema<IdeaCard> = s.lazySchema(() =>
  s.object<IdeaCard>(
    {
      ...ideaCardProperties,
      title: s.nullable(s.string().check(s.maxLength(200))),
      tags: s.array(s.string().check(s.maxLength(40))),
      entryCount: s.int().check(s.gte(0)),
      polishCount: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);

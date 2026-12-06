import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { draftKindSchema, type DraftKind } from "./draft-kind.js";

export type Draft = {
  id: string;
  title?: string | null;
  text: string;
  platform: string;
  platforms: string[];
  mediaUrls: string[];
  draftKind?: DraftKind | null;
  /**
   * ISO 8601 date/time for calendar placement. Does not schedule the draft — drafts never publish.
   */
  draftPlannedFor?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const draftProperties: s.Shape<Draft> = {
  id: s.string(),
  title: s.optionalNullable(s.string()),
  text: s.string(),
  platform: s.string(),
  platforms: s.array(s.string()),
  mediaUrls: s.array(s.string()),
  draftKind: s.optionalNullable(s.lazy(() => draftKindSchema)),
  draftPlannedFor: s.optionalNullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    mediaUrls: "media_urls",
    draftKind: "draft_kind",
    draftPlannedFor: "draft_planned_for",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const draftInternalSchema: Schema<Draft> = s.object<Draft>(draftProperties, {
  additionalProperties: s.json(),
});

export const draftSchema: Schema<Draft> = s.lazySchema(() =>
  s.object<Draft>(
    {
      ...draftProperties,
      mediaUrls: s.array(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

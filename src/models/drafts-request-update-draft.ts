import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  draftKindDraftsRequestUpdateDraftSchema,
  type DraftKindDraftsRequestUpdateDraft,
} from "./draft-kind-drafts-request-update-draft.js";

export type DraftsRequestUpdateDraft = {
  /** Draft content / caption. */
  text?: string;
  /** Draft title. */
  title?: string | null;
  /** Media URLs. */
  mediaUrls?: string[];
  /** Draft composition type. */
  draftKind?: DraftKindDraftsRequestUpdateDraft;
  /** ISO 8601 date/time for calendar placement (null clears it). */
  draftPlannedFor?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const draftsRequestUpdateDraftProperties: s.Shape<DraftsRequestUpdateDraft> = {
  text: s.optional(s.string()),
  title: s.optionalNullable(s.string()),
  mediaUrls: s.optional(s.array(s.string())),
  draftKind: s.optional(s.lazy(() => draftKindDraftsRequestUpdateDraftSchema)),
  draftPlannedFor: s.optionalNullable(s.dateTime()),
  _keysMap: {
    mediaUrls: "media_urls",
    draftKind: "draft_kind",
    draftPlannedFor: "draft_planned_for",
  },
};

export const draftsRequestUpdateDraftInternalSchema: Schema<DraftsRequestUpdateDraft> =
  s.object<DraftsRequestUpdateDraft>(draftsRequestUpdateDraftProperties, { additionalProperties: s.json() });

export const draftsRequestUpdateDraftSchema: Schema<DraftsRequestUpdateDraft> = s.lazySchema(() =>
  s.object<DraftsRequestUpdateDraft>(
    {
      ...draftsRequestUpdateDraftProperties,
      text: s.optional(s.string().check(s.minLength(1), s.maxLength(65000))),
      title: s.optionalNullable(s.string().check(s.maxLength(500))),
      mediaUrls: s.optional(s.array(s.string().check(s.url())).check(s.maxLength(10))),
    },
    { additionalProperties: s.json() },
  ),
);

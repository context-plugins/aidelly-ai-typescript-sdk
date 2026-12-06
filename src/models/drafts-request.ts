import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { draftKindDraftsRequestSchema, type DraftKindDraftsRequest } from "./draft-kind-drafts-request.js";

export type DraftsRequest = {
  /** Draft content / caption. */
  text: string;
  /** Draft title (optional). */
  title?: string | null;
  /**
   * Primary platform (e.g., "twitter", "instagram"). Provide `platform` or a non-empty `platforms`
   * array — one of the two is required.
   */
  platform?: string;
  /** List of platforms (optional, normalizes "x" to "twitter"). */
  platforms?: string[];
  /** Media URLs (optional). */
  mediaUrls?: string[];
  /** Draft composition type (default "post"). */
  draftKind?: DraftKindDraftsRequest;
  /** ISO 8601 date/time for calendar placement (optional, does not schedule). */
  draftPlannedFor?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const draftsRequestProperties: s.Shape<DraftsRequest> = {
  text: s.string(),
  title: s.optionalNullable(s.string()),
  platform: s.optional(s.string()),
  platforms: s.optional(s.array(s.string())),
  mediaUrls: s.optional(s.array(s.string())),
  draftKind: s.optional(s.lazy(() => draftKindDraftsRequestSchema)),
  draftPlannedFor: s.optionalNullable(s.dateTime()),
  _keysMap: {
    mediaUrls: "media_urls",
    draftKind: "draft_kind",
    draftPlannedFor: "draft_planned_for",
  },
};

export const draftsRequestInternalSchema: Schema<DraftsRequest> = s.object<DraftsRequest>(
  draftsRequestProperties,
  { additionalProperties: s.json() },
);

export const draftsRequestSchema: Schema<DraftsRequest> = s.lazySchema(() =>
  s.object<DraftsRequest>(
    {
      ...draftsRequestProperties,
      text: s.string().check(s.minLength(1), s.maxLength(65000)),
      title: s.optionalNullable(s.string().check(s.maxLength(500))),
      platform: s.optional(s.string().check(s.minLength(1))),
      platforms: s.optional(s.array(s.string().check(s.minLength(1)))),
      mediaUrls: s.optional(s.array(s.string().check(s.url())).check(s.maxLength(10))),
    },
    { additionalProperties: s.json() },
  ),
);

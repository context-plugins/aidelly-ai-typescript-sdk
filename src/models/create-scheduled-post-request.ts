import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recycleEntryInternalSchema, recycleEntrySchema, type RecycleEntry } from "./recycle-entry.js";

export type CreateScheduledPostRequest = {
  platform: string;
  /** A provider account ID from `/accounts`, or a social connection UUID selector. */
  accountId?: string;
  scheduledAt: Date;
  /** @default "UTC" */
  timezone?: string;
  /**
   * Post content. `payload.media` accepts URL objects, objects with `media_id`, or bare
   * media-library UUID strings owned by the selected workspace. `media[].type` accepts `image`,
   * `video`, `gif`, or `document`, and is resolved from the media-library row when omitted
   * (`application/pdf` → `document`). LinkedIn document posts attach one PDF (≤100 MB, ≤300 pages)
   * as `media[].type = "document"`; documents on any other platform are rejected with `422`.
   */
  payload: Record<string, unknown>;
  recycle?: RecycleEntry[];
  contentCampaignId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createScheduledPostRequestProperties: s.Shape<CreateScheduledPostRequest> = {
  platform: s.string(),
  accountId: s.optional(s.string()),
  scheduledAt: s.dateTime(),
  timezone: s.defaulted(s.string(), "UTC"),
  payload: s.record(s.string(), s.unknown()),
  recycle: s.optional(s.array(s.lazy(() => recycleEntryInternalSchema))),
  contentCampaignId: s.optionalNullable(s.string()),
  _keysMap: {
    accountId: "account_id",
    scheduledAt: "scheduled_at",
    contentCampaignId: "content_campaign_id",
  },
};

export const createScheduledPostRequestInternalSchema: Schema<CreateScheduledPostRequest> =
  s.object<CreateScheduledPostRequest>(createScheduledPostRequestProperties, {
    additionalProperties: s.json(),
  });

export const createScheduledPostRequestSchema: Schema<CreateScheduledPostRequest> = s.lazySchema(() =>
  s.object<CreateScheduledPostRequest>(
    {
      ...createScheduledPostRequestProperties,
      recycle: s.optional(s.array(s.lazy(() => recycleEntrySchema)).check(s.maxLength(6))),
    },
    { additionalProperties: s.json() },
  ),
);

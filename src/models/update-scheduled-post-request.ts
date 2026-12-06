import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recycleEntryInternalSchema, recycleEntrySchema, type RecycleEntry } from "./recycle-entry.js";

export type UpdateScheduledPostRequest = {
  scheduledAt?: Date;
  timezone?: string;
  /**
   * Replacement post content. `payload.media` accepts URL objects, objects with `media_id`, or bare
   * media-library UUID strings owned by the selected workspace.
   */
  payload?: Record<string, unknown>;
  recycle?: RecycleEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateScheduledPostRequestProperties: s.Shape<UpdateScheduledPostRequest> = {
  scheduledAt: s.optional(s.dateTime()),
  timezone: s.optional(s.string()),
  payload: s.optional(s.record(s.string(), s.unknown())),
  recycle: s.optional(s.array(s.lazy(() => recycleEntryInternalSchema))),
  _keysMap: {
    scheduledAt: "scheduled_at",
  },
};

export const updateScheduledPostRequestInternalSchema: Schema<UpdateScheduledPostRequest> =
  s.object<UpdateScheduledPostRequest>(updateScheduledPostRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateScheduledPostRequestSchema: Schema<UpdateScheduledPostRequest> = s.lazySchema(() =>
  s.object<UpdateScheduledPostRequest>(
    {
      ...updateScheduledPostRequestProperties,
      recycle: s.optional(s.array(s.lazy(() => recycleEntrySchema)).check(s.maxLength(6))),
    },
    { additionalProperties: s.json() },
  ),
);

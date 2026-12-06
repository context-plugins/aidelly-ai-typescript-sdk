import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAidellyPublicScheduledPostsApiSchema,
  type StatusAidellyPublicScheduledPostsApi,
} from "./status-aidelly-public-scheduled-posts-api.js";

export type ScheduledPostDeleteResponse = {
  id?: string;
  status?: StatusAidellyPublicScheduledPostsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledPostDeleteResponseSchema: Schema<ScheduledPostDeleteResponse> =
  s.object<ScheduledPostDeleteResponse>(
    {
      id: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAidellyPublicScheduledPostsApiSchema)),
    },
    { additionalProperties: s.json() },
  );

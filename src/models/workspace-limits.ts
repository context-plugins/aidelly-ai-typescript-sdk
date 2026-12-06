import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Usage limits for a workspace */
export type WorkspaceLimits = {
  postsPerDay?: number;
  mediaPerPost?: number;
  storageGb?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceLimitsSchema: Schema<WorkspaceLimits> = s.object<WorkspaceLimits>(
  {
    postsPerDay: s.optional(s.int()),
    mediaPerPost: s.optional(s.int()),
    storageGb: s.optional(s.float64()),
    _keysMap: {
      postsPerDay: "posts_per_day",
      mediaPerPost: "media_per_post",
      storageGb: "storage_gb",
    },
  },
  { additionalProperties: s.json() },
);

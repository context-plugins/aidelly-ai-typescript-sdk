import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAidellyPublicScheduledPostsApi = {
  Canceled: "canceled",
} as const;
export type StatusAidellyPublicScheduledPostsApi =
  | (typeof StatusAidellyPublicScheduledPostsApi)[keyof typeof StatusAidellyPublicScheduledPostsApi]
  | (string & {});

export const statusAidellyPublicScheduledPostsApiSchema: EnumSchema<StatusAidellyPublicScheduledPostsApi> =
  s.enumOf<StatusAidellyPublicScheduledPostsApi>(StatusAidellyPublicScheduledPostsApi);

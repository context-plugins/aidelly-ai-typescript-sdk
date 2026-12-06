import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the composer authored a single post or a thread. Optional — when omitted,
 * threads are inferred from `thread.parts.length > 1`.
 */
export const DraftKindAidellyPublicPostsApi = {
  Post: "post",
  Thread: "thread",
} as const;
export type DraftKindAidellyPublicPostsApi =
  | (typeof DraftKindAidellyPublicPostsApi)[keyof typeof DraftKindAidellyPublicPostsApi]
  | (string & {});

export const draftKindAidellyPublicPostsApiSchema: EnumSchema<DraftKindAidellyPublicPostsApi> =
  s.enumOf<DraftKindAidellyPublicPostsApi>(DraftKindAidellyPublicPostsApi);

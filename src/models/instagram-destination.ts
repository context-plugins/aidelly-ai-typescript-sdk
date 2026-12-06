import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Instagram-only destination. Use post for feed only, stories for Stories only, or post_stories for
 * both feed and Stories.
 */
export const InstagramDestination = {
  Post: "post",
  Stories: "stories",
  PostStories: "post_stories",
} as const;
export type InstagramDestination =
  | (typeof InstagramDestination)[keyof typeof InstagramDestination]
  | (string & {});

export const instagramDestinationSchema: EnumSchema<InstagramDestination> =
  s.enumOf<InstagramDestination>(InstagramDestination);

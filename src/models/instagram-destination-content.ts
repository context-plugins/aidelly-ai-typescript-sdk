import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Instagram destination for posts. Use "stories" for Story-only or "post_stories" for feed + Story.
 */
export const InstagramDestinationContent = {
  Post: "post",
  Stories: "stories",
  PostStories: "post_stories",
} as const;
export type InstagramDestinationContent =
  | (typeof InstagramDestinationContent)[keyof typeof InstagramDestinationContent]
  | (string & {});

export const instagramDestinationContentSchema: EnumSchema<InstagramDestinationContent> =
  s.enumOf<InstagramDestinationContent>(InstagramDestinationContent);

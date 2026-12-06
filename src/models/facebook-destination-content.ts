import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Facebook destination for posts. Use "stories" for a Page Story only or "post_stories" for feed +
 * Story. Behind the FACEBOOK_STORIES_ENABLED feature flag.
 */
export const FacebookDestinationContent = {
  Post: "post",
  Stories: "stories",
  PostStories: "post_stories",
} as const;
export type FacebookDestinationContent =
  | (typeof FacebookDestinationContent)[keyof typeof FacebookDestinationContent]
  | (string & {});

export const facebookDestinationContentSchema: EnumSchema<FacebookDestinationContent> =
  s.enumOf<FacebookDestinationContent>(FacebookDestinationContent);

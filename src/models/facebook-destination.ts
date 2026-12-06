import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Facebook-only destination. Use post for feed only, stories for a Page Story only, or post_stories
 * for both. Behind the FACEBOOK_STORIES_ENABLED feature flag - requests that set it while the flag
 * is off are rejected with a validation error.
 */
export const FacebookDestination = {
  Post: "post",
  Stories: "stories",
  PostStories: "post_stories",
} as const;
export type FacebookDestination =
  | (typeof FacebookDestination)[keyof typeof FacebookDestination]
  | (string & {});

export const facebookDestinationSchema: EnumSchema<FacebookDestination> =
  s.enumOf<FacebookDestination>(FacebookDestination);

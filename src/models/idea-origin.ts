import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the idea was started. */
export const IdeaOrigin = {
  Blank: "blank",
  Prompt: "prompt",
  TrendingTopic: "trending_topic",
} as const;
export type IdeaOrigin = (typeof IdeaOrigin)[keyof typeof IdeaOrigin] | (string & {});

export const ideaOriginSchema: EnumSchema<IdeaOrigin> = s.enumOf<IdeaOrigin>(IdeaOrigin);

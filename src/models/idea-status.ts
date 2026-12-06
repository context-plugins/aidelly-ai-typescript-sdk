import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdeaStatus = {
  Active: "active",
  Archived: "archived",
} as const;
export type IdeaStatus = (typeof IdeaStatus)[keyof typeof IdeaStatus] | (string & {});

export const ideaStatusSchema: EnumSchema<IdeaStatus> = s.enumOf<IdeaStatus>(IdeaStatus);

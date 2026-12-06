import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Type = {
  Voice: "voice",
  Audience: "audience",
  Offer: "offer",
  Proof: "proof",
  Story: "story",
  Belief: "belief",
  Pillar: "pillar",
  Lesson: "lesson",
  Fact: "fact",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);

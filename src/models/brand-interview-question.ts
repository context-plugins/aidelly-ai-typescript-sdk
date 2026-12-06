import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrandInterviewQuestion = {
  id: string;
  prompt: string;
  topic?: string | null;
  /** Why this question was generated for the brand. */
  rationale?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandInterviewQuestionSchema: Schema<BrandInterviewQuestion> = s.object<BrandInterviewQuestion>(
  {
    id: s.string(),
    prompt: s.string(),
    topic: s.optionalNullable(s.string()),
    rationale: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);

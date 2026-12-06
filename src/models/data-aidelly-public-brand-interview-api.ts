import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandInterviewQuestionSchema, type BrandInterviewQuestion } from "./brand-interview-question.js";

export type DataAidellyPublicBrandInterviewApi = {
  questions?: BrandInterviewQuestion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicBrandInterviewApiSchema: Schema<DataAidellyPublicBrandInterviewApi> =
  s.object<DataAidellyPublicBrandInterviewApi>(
    {
      questions: s.optional(s.array(s.lazy(() => brandInterviewQuestionSchema))),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdeasInterviewQuestionsRequest = {
  /** @default 8 */
  count?: number;
  /** Optional steering hint to bias the question set. */
  steer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ideasInterviewQuestionsRequestProperties: s.Shape<IdeasInterviewQuestionsRequest> = {
  count: s.defaulted(s.int(), 8),
  steer: s.optional(s.string()),
};

export const ideasInterviewQuestionsRequestInternalSchema: Schema<IdeasInterviewQuestionsRequest> =
  s.object<IdeasInterviewQuestionsRequest>(ideasInterviewQuestionsRequestProperties, {
    additionalProperties: s.json(),
  });

export const ideasInterviewQuestionsRequestSchema: Schema<IdeasInterviewQuestionsRequest> = s.lazySchema(() =>
  s.object<IdeasInterviewQuestionsRequest>(
    {
      ...ideasInterviewQuestionsRequestProperties,
      count: s.defaulted(s.int().check(s.gte(4), s.lte(20)), 8),
    },
    { additionalProperties: s.json() },
  ),
);

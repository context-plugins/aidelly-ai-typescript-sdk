import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailsInternalSchema, detailsSchema, type Details } from "./unions/details.js";

export type ErrorWithDetails = {
  code: string;
  message: string;
  /** Machine-readable error details object. Plan/feature gates use PlanLimitErrorDetails. */
  details?: Details;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorWithDetailsProperties: s.Shape<ErrorWithDetails> = {
  code: s.string(),
  message: s.string(),
  details: s.optional(s.lazy(() => detailsInternalSchema)),
};

export const errorWithDetailsInternalSchema: Schema<ErrorWithDetails> = s.object<ErrorWithDetails>(
  errorWithDetailsProperties,
  { additionalProperties: s.json() },
);

export const errorWithDetailsSchema: Schema<ErrorWithDetails> = s.lazySchema(() =>
  s.object<ErrorWithDetails>(
    {
      ...errorWithDetailsProperties,
      details: s.optional(s.lazy(() => detailsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailsInternalSchema, detailsSchema, type Details } from "./unions/details.js";

export type Error = {
  code: string;
  message: string;
  /** Machine-readable error details object. Plan/feature gates use PlanLimitErrorDetails. */
  details?: Details;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorProperties: s.Shape<Error> = {
  code: s.string(),
  message: s.string(),
  details: s.optional(s.lazy(() => detailsInternalSchema)),
};

export const errorInternalSchema: Schema<Error> = s.object<Error>(errorProperties, {
  additionalProperties: s.json(),
});

export const errorSchema: Schema<Error> = s.lazySchema(() =>
  s.object<Error>(
    {
      ...errorProperties,
      details: s.optional(s.lazy(() => detailsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  planLimitErrorDetailsInternalSchema,
  planLimitErrorDetailsSchema,
  type PlanLimitErrorDetails,
} from "../plan-limit-error-details.js";

/** Machine-readable error details object. Plan/feature gates use PlanLimitErrorDetails. */
export type Details = PlanLimitErrorDetails | Record<string, unknown>;

export const detailsInternalSchema: Schema<Details> = s.of<Details>(
  s.union([s.lazy(() => planLimitErrorDetailsInternalSchema), s.record(s.string(), s.unknown())]),
);

export const detailsSchema: Schema<Details> = s.lazySchema(() =>
  s.of<Details>(s.union([s.lazy(() => planLimitErrorDetailsSchema), s.record(s.string(), s.unknown())])),
);

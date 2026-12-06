import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PlanLimitErrorDetails = {
  limitKey: string;
  planTier: string;
  currentUsage: number | null;
  limit: number | null;
  resetAt: Date | null;
  recommendedPlan: string | null;
  upgradeUrl: string;
};

const planLimitErrorDetailsProperties: s.Shape<PlanLimitErrorDetails> = {
  limitKey: s.string(),
  planTier: s.string(),
  currentUsage: s.nullable(s.int()),
  limit: s.nullable(s.int()),
  resetAt: s.nullable(s.dateTime()),
  recommendedPlan: s.nullable(s.string()),
  upgradeUrl: s.string(),
  _keysMap: {
    limitKey: "limit_key",
    planTier: "plan_tier",
    currentUsage: "current_usage",
    resetAt: "reset_at",
    recommendedPlan: "recommended_plan",
    upgradeUrl: "upgrade_url",
  },
};

export const planLimitErrorDetailsInternalSchema: Schema<PlanLimitErrorDetails> =
  s.object<PlanLimitErrorDetails>(planLimitErrorDetailsProperties);

export const planLimitErrorDetailsSchema: Schema<PlanLimitErrorDetails> = s.lazySchema(() =>
  s.object<PlanLimitErrorDetails>({
    ...planLimitErrorDetailsProperties,
    upgradeUrl: s.string().check(s.url()),
  }),
);

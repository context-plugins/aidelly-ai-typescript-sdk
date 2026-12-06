import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AiCreditBalance = {
  /** Whether credit enforcement is active for this workspace. */
  enforced: boolean;
  /** Workspace ID. */
  workspaceId?: string | null;
  /** Total spendable credits (trial + included + purchased). */
  balance: number;
  /** Monthly included credits from the plan (0 if trialing). */
  planCredits: number;
  /** Current plan tier (free, launch, scale, agency). */
  planId: string;
  /** Billing cycle (monthly, annual). */
  billingCycle: string;
  /** Account status. */
  status?: string | null;
  /** ISO 8601 timestamp when trial ends (null if not trialing). */
  trialEndsAt?: Date | null;
  /** True if the account is currently in trial. */
  isTrialing?: boolean;
  /** True if the trial has expired. */
  isExpiredTrial?: boolean;
  /** True if the plan is active and not past due. */
  isPlanActive?: boolean;
  /** True if pay-as-you-go (overage) is enabled. */
  paygEnabled: boolean;
  /** USD cost per credit for overage charges. */
  paygRateUsdPerCredit: number;
  /** PAYG credits metered (charged) this month. */
  overageMeteredThisMonth?: number;
  /** Stripe customer ID. */
  stripeCustomerId?: string | null;
  /** Stripe subscription ID (for PAYG, not base plan). */
  stripeSubscriptionId?: string | null;
  /** Spendable trial grant credits. */
  trialBalance?: number | null;
  /** Spendable included (plan) credits for current month. */
  includedBalance?: number | null;
  /** Spendable purchased add-on credits. */
  purchasedBalance?: number | null;
  /** Total purchased credits (including spent). */
  purchasedTotal?: number | null;
  /** Total trial grant credits (including spent/expired). */
  trialTotal?: number | null;
  /** Total included credits for current month. */
  includedTotal?: number | null;
  /** Total spendable pool at start of period. */
  creditPoolTotal?: number | null;
  /** ISO 8601 timestamp for next monthly reset (null if no included credits). */
  nextResetAt?: Date | null;
  /** Internal ledger version for debugging. */
  ledgerVersion?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiCreditBalanceSchema: Schema<AiCreditBalance> = s.object<AiCreditBalance>(
  {
    enforced: s.boolean(),
    workspaceId: s.optionalNullable(s.string()),
    balance: s.int(),
    planCredits: s.int(),
    planId: s.string(),
    billingCycle: s.string(),
    status: s.optionalNullable(s.string()),
    trialEndsAt: s.optionalNullable(s.dateTime()),
    isTrialing: s.optional(s.boolean()),
    isExpiredTrial: s.optional(s.boolean()),
    isPlanActive: s.optional(s.boolean()),
    paygEnabled: s.boolean(),
    paygRateUsdPerCredit: s.float64(),
    overageMeteredThisMonth: s.optional(s.int()),
    stripeCustomerId: s.optionalNullable(s.string()),
    stripeSubscriptionId: s.optionalNullable(s.string()),
    trialBalance: s.optionalNullable(s.int()),
    includedBalance: s.optionalNullable(s.int()),
    purchasedBalance: s.optionalNullable(s.int()),
    purchasedTotal: s.optionalNullable(s.int()),
    trialTotal: s.optionalNullable(s.int()),
    includedTotal: s.optionalNullable(s.int()),
    creditPoolTotal: s.optionalNullable(s.int()),
    nextResetAt: s.optionalNullable(s.dateTime()),
    ledgerVersion: s.optionalNullable(s.int()),
    _keysMap: {
      workspaceId: "workspace_id",
      planCredits: "plan_credits",
      planId: "plan_id",
      billingCycle: "billing_cycle",
      trialEndsAt: "trial_ends_at",
      isTrialing: "is_trialing",
      isExpiredTrial: "is_expired_trial",
      isPlanActive: "is_plan_active",
      paygEnabled: "payg_enabled",
      paygRateUsdPerCredit: "payg_rate_usd_per_credit",
      overageMeteredThisMonth: "overage_metered_this_month",
      stripeCustomerId: "stripe_customer_id",
      stripeSubscriptionId: "stripe_subscription_id",
      trialBalance: "trial_balance",
      includedBalance: "included_balance",
      purchasedBalance: "purchased_balance",
      purchasedTotal: "purchased_total",
      trialTotal: "trial_total",
      includedTotal: "included_total",
      creditPoolTotal: "credit_pool_total",
      nextResetAt: "next_reset_at",
      ledgerVersion: "ledger_version",
    },
  },
  { additionalProperties: s.json() },
);

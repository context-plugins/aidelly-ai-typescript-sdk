import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aiCreditBalanceSchema, type AiCreditBalance } from "./ai-credit-balance.js";

export type DataAidellyPublicUsageApi = {
  balance?: AiCreditBalance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicUsageApiSchema: Schema<DataAidellyPublicUsageApi> =
  s.object<DataAidellyPublicUsageApi>(
    {
      balance: s.optional(s.lazy(() => aiCreditBalanceSchema)),
    },
    { additionalProperties: s.json() },
  );

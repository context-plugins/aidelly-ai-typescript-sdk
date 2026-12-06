import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { CampaignDurationDays, campaignDurationDaysSchema } from "./campaign-duration-days.js";
import { guardrailsInternalSchema, guardrailsSchema, type Guardrails } from "./guardrails.js";
import { MatchType, matchTypeSchema } from "./match-type.js";
import {
  platformAidellyPublicInboxApiSchema,
  type PlatformAidellyPublicInboxApi,
} from "./platform-aidelly-public-inbox-api.js";
import { ResponseMode, responseModeSchema } from "./response-mode.js";
import { TriggerEvent, triggerEventSchema } from "./trigger-event.js";

export type InboxAutomationsRequest = {
  /** Instagram account id or Facebook Page id from the workspace's connected accounts. */
  platformAccountId: string;
  message: string;
  /** Required when triggerEvent is `comment`. */
  keyword?: string;
  /** @default MatchType.Contains */
  matchType?: MatchType;
  /** @default CampaignDurationDays._30 */
  campaignDurationDays?: CampaignDurationDays;
  /** @default true */
  enabled?: boolean;
  /** @default TriggerEvent.Comment */
  triggerEvent?: TriggerEvent;
  /** @default ResponseMode.Template */
  responseMode?: ResponseMode;
  /** Optional. Derived from the selected account when omitted. */
  platform?: PlatformAidellyPublicInboxApi;
  guardrails?: Guardrails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const inboxAutomationsRequestProperties: s.Shape<InboxAutomationsRequest> = {
  platformAccountId: s.string(),
  message: s.string(),
  keyword: s.optional(s.string()),
  matchType: s.defaulted(matchTypeSchema, MatchType.Contains),
  campaignDurationDays: s.defaulted(campaignDurationDaysSchema, CampaignDurationDays._30),
  enabled: s.defaulted(s.boolean(), true),
  triggerEvent: s.defaulted(triggerEventSchema, TriggerEvent.Comment),
  responseMode: s.defaulted(responseModeSchema, ResponseMode.Template),
  platform: s.optional(s.lazy(() => platformAidellyPublicInboxApiSchema)),
  guardrails: s.optional(s.lazy(() => guardrailsInternalSchema)),
};

export const inboxAutomationsRequestInternalSchema: Schema<InboxAutomationsRequest> =
  s.object<InboxAutomationsRequest>(inboxAutomationsRequestProperties, { additionalProperties: s.json() });

export const inboxAutomationsRequestSchema: Schema<InboxAutomationsRequest> = s.lazySchema(() =>
  s.object<InboxAutomationsRequest>(
    {
      ...inboxAutomationsRequestProperties,
      platformAccountId: s.string().check(s.minLength(1), s.maxLength(255)),
      message: s.string().check(s.minLength(1), s.maxLength(5000)),
      keyword: s.optional(s.string().check(s.minLength(1), s.maxLength(100))),
      guardrails: s.optional(s.lazy(() => guardrailsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

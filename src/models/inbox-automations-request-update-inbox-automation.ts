import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignDurationDaysSchema, type CampaignDurationDays } from "./campaign-duration-days.js";
import { guardrailsInternalSchema, guardrailsSchema, type Guardrails } from "./guardrails.js";
import { matchTypeSchema, type MatchType } from "./match-type.js";
import {
  platformInboxAutomationsRequestSchema,
  type PlatformInboxAutomationsRequest,
} from "./platform-inbox-automations-request.js";
import { responseModeSchema, type ResponseMode } from "./response-mode.js";
import { triggerEventSchema, type TriggerEvent } from "./trigger-event.js";

export type InboxAutomationsRequestUpdateInboxAutomation = {
  platformAccountId?: string;
  keyword?: string;
  matchType?: MatchType;
  message?: string;
  campaignDurationDays?: CampaignDurationDays;
  enabled?: boolean;
  triggerEvent?: TriggerEvent;
  responseMode?: ResponseMode;
  /** Optional. Checked against the selected account rather than stored directly. */
  platform?: PlatformInboxAutomationsRequest;
  guardrails?: Guardrails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const inboxAutomationsRequestUpdateInboxAutomationProperties: s.Shape<InboxAutomationsRequestUpdateInboxAutomation> =
  {
    platformAccountId: s.optional(s.string()),
    keyword: s.optional(s.string()),
    matchType: s.optional(s.lazy(() => matchTypeSchema)),
    message: s.optional(s.string()),
    campaignDurationDays: s.optional(s.lazy(() => campaignDurationDaysSchema)),
    enabled: s.optional(s.boolean()),
    triggerEvent: s.optional(s.lazy(() => triggerEventSchema)),
    responseMode: s.optional(s.lazy(() => responseModeSchema)),
    platform: s.optional(s.lazy(() => platformInboxAutomationsRequestSchema)),
    guardrails: s.optional(s.lazy(() => guardrailsInternalSchema)),
  };

export const inboxAutomationsRequestUpdateInboxAutomationInternalSchema: Schema<InboxAutomationsRequestUpdateInboxAutomation> =
  s.object<InboxAutomationsRequestUpdateInboxAutomation>(
    inboxAutomationsRequestUpdateInboxAutomationProperties,
    { additionalProperties: s.json() },
  );

export const inboxAutomationsRequestUpdateInboxAutomationSchema: Schema<InboxAutomationsRequestUpdateInboxAutomation> =
  s.lazySchema(() =>
    s.object<InboxAutomationsRequestUpdateInboxAutomation>(
      {
        ...inboxAutomationsRequestUpdateInboxAutomationProperties,
        platformAccountId: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
        keyword: s.optional(s.string().check(s.minLength(1), s.maxLength(100))),
        message: s.optional(s.string().check(s.minLength(1), s.maxLength(5000))),
        guardrails: s.optional(s.lazy(() => guardrailsSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

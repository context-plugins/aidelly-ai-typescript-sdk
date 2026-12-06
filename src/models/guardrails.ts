import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quietHoursInternalSchema, quietHoursSchema, type QuietHours } from "./quiet-hours.js";

export type Guardrails = {
  maxRepliesPerConversationPerDay?: number;
  handoffKeywords?: string[];
  quietHours?: QuietHours;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const guardrailsProperties: s.Shape<Guardrails> = {
  maxRepliesPerConversationPerDay: s.optional(s.int()),
  handoffKeywords: s.optional(s.array(s.string())),
  quietHours: s.optional(s.lazy(() => quietHoursInternalSchema)),
};

export const guardrailsInternalSchema: Schema<Guardrails> = s.object<Guardrails>(guardrailsProperties, {
  additionalProperties: s.json(),
});

export const guardrailsSchema: Schema<Guardrails> = s.lazySchema(() =>
  s.object<Guardrails>(
    {
      ...guardrailsProperties,
      maxRepliesPerConversationPerDay: s.optional(s.int().check(s.gte(1), s.lte(10))),
      handoffKeywords: s.optional(s.array(s.string().check(s.maxLength(100))).check(s.maxLength(10))),
      quietHours: s.optional(s.lazy(() => quietHoursSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

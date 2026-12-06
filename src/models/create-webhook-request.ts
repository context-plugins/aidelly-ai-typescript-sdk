import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type CreateWebhookRequest = {
  url: string;
  events?: Event[];
  secret?: string;
  description?: string;
};

const createWebhookRequestProperties: s.Shape<CreateWebhookRequest> = {
  url: s.string(),
  events: s.optional(s.array(s.lazy(() => eventSchema))),
  secret: s.optional(s.string()),
  description: s.optional(s.string()),
};

export const createWebhookRequestInternalSchema: Schema<CreateWebhookRequest> =
  s.object<CreateWebhookRequest>(createWebhookRequestProperties);

export const createWebhookRequestSchema: Schema<CreateWebhookRequest> = s.lazySchema(() =>
  s.object<CreateWebhookRequest>({
    ...createWebhookRequestProperties,
    url: s.string().check(s.url()),
    secret: s.optional(s.string().check(s.minLength(12), s.maxLength(128))),
    description: s.optional(s.string().check(s.maxLength(140))),
  }),
);

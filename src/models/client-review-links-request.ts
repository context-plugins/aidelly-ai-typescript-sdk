import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientReviewLinksRequest = {
  /** Human-readable name for the link */
  label: string;
  /** Optional client email for notifications */
  clientEmail?: string;
  /** Optional expiration timestamp in ISO 8601 format */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const clientReviewLinksRequestProperties: s.Shape<ClientReviewLinksRequest> = {
  label: s.string(),
  clientEmail: s.optional(s.string()),
  expiresAt: s.optional(s.dateTime()),
  _keysMap: {
    clientEmail: "client_email",
    expiresAt: "expires_at",
  },
};

export const clientReviewLinksRequestInternalSchema: Schema<ClientReviewLinksRequest> =
  s.object<ClientReviewLinksRequest>(clientReviewLinksRequestProperties, { additionalProperties: s.json() });

export const clientReviewLinksRequestSchema: Schema<ClientReviewLinksRequest> = s.lazySchema(() =>
  s.object<ClientReviewLinksRequest>(
    {
      ...clientReviewLinksRequestProperties,
      label: s.string().check(s.minLength(1), s.maxLength(200)),
      clientEmail: s.optional(s.string().check(s.maxLength(320), s.email())),
    },
    { additionalProperties: s.json() },
  ),
);

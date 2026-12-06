import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Link = {
  id?: string;
  label?: string | null;
  isEnabled?: boolean;
  clientEmail?: string | null;
  expiresAt?: Date | null;
  viewCount?: number;
  lastViewedAt?: Date | null;
  revokedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkProperties: s.Shape<Link> = {
  id: s.optional(s.string()),
  label: s.optionalNullable(s.string()),
  isEnabled: s.optional(s.boolean()),
  clientEmail: s.optionalNullable(s.string()),
  expiresAt: s.optionalNullable(s.dateTime()),
  viewCount: s.optional(s.int()),
  lastViewedAt: s.optionalNullable(s.dateTime()),
  revokedAt: s.optionalNullable(s.dateTime()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
  _keysMap: {
    isEnabled: "is_enabled",
    clientEmail: "client_email",
    expiresAt: "expires_at",
    viewCount: "view_count",
    lastViewedAt: "last_viewed_at",
    revokedAt: "revoked_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const linkInternalSchema: Schema<Link> = s.object<Link>(linkProperties, {
  additionalProperties: s.json(),
});

export const linkSchema: Schema<Link> = s.lazySchema(() =>
  s.object<Link>(
    {
      ...linkProperties,
      clientEmail: s.optionalNullable(s.string().check(s.email())),
      viewCount: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);

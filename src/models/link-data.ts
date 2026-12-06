import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinkData = {
  id?: string;
  label?: string;
  isEnabled?: boolean;
  clientEmail?: string | null;
  expiresAt?: Date | null;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkDataProperties: s.Shape<LinkData> = {
  id: s.optional(s.string()),
  label: s.optional(s.string()),
  isEnabled: s.optional(s.boolean()),
  clientEmail: s.optionalNullable(s.string()),
  expiresAt: s.optionalNullable(s.dateTime()),
  createdAt: s.optional(s.dateTime()),
  _keysMap: {
    isEnabled: "is_enabled",
    clientEmail: "client_email",
    expiresAt: "expires_at",
    createdAt: "created_at",
  },
};

export const linkDataInternalSchema: Schema<LinkData> = s.object<LinkData>(linkDataProperties, {
  additionalProperties: s.json(),
});

export const linkDataSchema: Schema<LinkData> = s.lazySchema(() =>
  s.object<LinkData>(
    {
      ...linkDataProperties,
      clientEmail: s.optionalNullable(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);

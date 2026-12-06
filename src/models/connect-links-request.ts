import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectLinksRequest = {
  title?: string;
  /** Optional password to protect the connect link */
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const connectLinksRequestProperties: s.Shape<ConnectLinksRequest> = {
  title: s.optional(s.string()),
  password: s.optional(s.string()),
};

export const connectLinksRequestInternalSchema: Schema<ConnectLinksRequest> = s.object<ConnectLinksRequest>(
  connectLinksRequestProperties,
  { additionalProperties: s.json() },
);

export const connectLinksRequestSchema: Schema<ConnectLinksRequest> = s.lazySchema(() =>
  s.object<ConnectLinksRequest>(
    {
      ...connectLinksRequestProperties,
      title: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
      password: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
    },
    { additionalProperties: s.json() },
  ),
);

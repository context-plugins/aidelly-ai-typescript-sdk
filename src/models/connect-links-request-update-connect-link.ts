import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectLinksRequestUpdateConnectLink = {
  title?: string;
  isEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const connectLinksRequestUpdateConnectLinkProperties: s.Shape<ConnectLinksRequestUpdateConnectLink> = {
  title: s.optional(s.string()),
  isEnabled: s.optional(s.boolean()),
  _keysMap: {
    isEnabled: "is_enabled",
  },
};

export const connectLinksRequestUpdateConnectLinkInternalSchema: Schema<ConnectLinksRequestUpdateConnectLink> =
  s.object<ConnectLinksRequestUpdateConnectLink>(connectLinksRequestUpdateConnectLinkProperties, {
    additionalProperties: s.json(),
  });

export const connectLinksRequestUpdateConnectLinkSchema: Schema<ConnectLinksRequestUpdateConnectLink> =
  s.lazySchema(() =>
    s.object<ConnectLinksRequestUpdateConnectLink>(
      {
        ...connectLinksRequestUpdateConnectLinkProperties,
        title: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
      },
      { additionalProperties: s.json() },
    ),
  );

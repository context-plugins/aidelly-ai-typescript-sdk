import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksRequest = {
  targetUrl: string;
  /** Optional originating platform identifier (e.g. `instagram`). */
  sourcePlatform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linksRequestProperties: s.Shape<LinksRequest> = {
  targetUrl: s.string(),
  sourcePlatform: s.optional(s.string()),
  _keysMap: {
    targetUrl: "target_url",
    sourcePlatform: "source_platform",
  },
};

export const linksRequestInternalSchema: Schema<LinksRequest> = s.object<LinksRequest>(
  linksRequestProperties,
  { additionalProperties: s.json() },
);

export const linksRequestSchema: Schema<LinksRequest> = s.lazySchema(() =>
  s.object<LinksRequest>(
    {
      ...linksRequestProperties,
      targetUrl: s.string().check(s.maxLength(2048), s.url()),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompetitorsRequest = {
  domain: string;
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const competitorsRequestProperties: s.Shape<CompetitorsRequest> = {
  domain: s.string(),
  displayName: s.optional(s.string()),
  _keysMap: {
    displayName: "display_name",
  },
};

export const competitorsRequestInternalSchema: Schema<CompetitorsRequest> = s.object<CompetitorsRequest>(
  competitorsRequestProperties,
  { additionalProperties: s.json() },
);

export const competitorsRequestSchema: Schema<CompetitorsRequest> = s.lazySchema(() =>
  s.object<CompetitorsRequest>(
    {
      ...competitorsRequestProperties,
      domain: s.string().check(s.minLength(3), s.maxLength(253)),
      displayName: s.optional(s.string().check(s.maxLength(120))),
    },
    { additionalProperties: s.json() },
  ),
);

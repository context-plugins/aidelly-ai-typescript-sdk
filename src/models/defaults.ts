import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Defaults = {
  captionTemplate?: string;
  appendUtm?: boolean;
  offsetSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultsSchema: Schema<Defaults> = s.object<Defaults>(
  {
    captionTemplate: s.optional(s.string()),
    appendUtm: s.optional(s.boolean()),
    offsetSeconds: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);

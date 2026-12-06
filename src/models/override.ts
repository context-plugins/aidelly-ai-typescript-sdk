import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Override = {
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overrideSchema: Schema<Override> = s.object<Override>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

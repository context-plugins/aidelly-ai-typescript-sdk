import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Credits = {
  used?: number;
  allocation?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditsSchema: Schema<Credits> = s.object<Credits>(
  {
    used: s.optional(s.int()),
    allocation: s.optionalNullable(s.int()),
  },
  { additionalProperties: s.json() },
);

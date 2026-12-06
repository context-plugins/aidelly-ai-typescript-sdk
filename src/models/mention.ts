import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Mention = {
  userId?: string;
  name?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mentionSchema: Schema<Mention> = s.object<Mention>(
  {
    userId: s.optional(s.string()),
    name: s.optionalNullable(s.string()),
    _keysMap: {
      userId: "user_id",
    },
  },
  { additionalProperties: s.json() },
);

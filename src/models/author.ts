import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Author = {
  /** User ID or "client" for client-authored comments */
  id?: string;
  /** Author display name */
  name?: string | null;
  /** Author email address */
  email?: string | null;
  /** Author avatar URL */
  avatarUrl?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorSchema: Schema<Author> = s.object<Author>(
  {
    id: s.optional(s.string()),
    name: s.optionalNullable(s.string()),
    email: s.optionalNullable(s.string()),
    avatarUrl: s.optionalNullable(s.string()),
    _keysMap: {
      avatarUrl: "avatar_url",
    },
  },
  { additionalProperties: s.json() },
);

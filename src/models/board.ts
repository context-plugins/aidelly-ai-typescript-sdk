import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Board = {
  id?: string;
  name?: string;
  privacy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const boardSchema: Schema<Board> = s.object<Board>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    privacy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { derivedPostSchema, type DerivedPost } from "./derived-post.js";

export type Preview = {
  sourcePost?: Record<string, unknown>;
  derivedPosts?: DerivedPost[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewSchema: Schema<Preview> = s.object<Preview>(
  {
    sourcePost: s.optional(s.record(s.string(), s.unknown())),
    derivedPosts: s.optional(s.array(s.lazy(() => derivedPostSchema))),
  },
  { additionalProperties: s.json() },
);

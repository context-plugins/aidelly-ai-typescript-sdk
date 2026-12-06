import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { partInternalSchema, partSchema, type Part } from "./part.js";

/**
 * Native thread composition. Honored on platforms whose `capabilities.thread` is true (X, Bluesky,
 * Threads). Each part publishes as a reply chained off the previous one. `parts[0]` is the root
 * post and shares text with `content.text`.
 */
export type Thread = {
  parts: Part[];
  /**
   * Per-platform override (`{ twitter: [...], bluesky: [...] }`). Falls back to `parts` when
   * missing.
   */
  overrides?: Record<string, unknown>;
};

const threadProperties: s.Shape<Thread> = {
  parts: s.array(s.lazy(() => partInternalSchema)),
  overrides: s.optional(s.record(s.string(), s.unknown())),
};

export const threadInternalSchema: Schema<Thread> = s.object<Thread>(threadProperties);

export const threadSchema: Schema<Thread> = s.lazySchema(() =>
  s.object<Thread>({
    ...threadProperties,
    parts: s.array(s.lazy(() => partSchema)).check(s.minLength(2), s.maxLength(25)),
  }),
);

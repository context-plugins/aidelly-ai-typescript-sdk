import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { delayMinutesSchema, type DelayMinutes } from "./delay-minutes.js";

/**
 * Auto-posts a comment on the published post. Honored on platforms whose
 * `capabilities.firstComment` is true (Facebook, Instagram, LinkedIn, YouTube, X, Bluesky,
 * Threads).
 */
export type FirstComment = {
  /** Global comment text. Default for every capable platform. */
  text: string;
  /**
   * Per-platform override (`{ instagram: "...", facebook: "..." }`). Falls back to `text` when
   * missing or empty.
   */
  overrides?: Record<string, string>;
  /**
   * Minutes to wait after the main publish before posting the comment. Fully honored on scheduled
   * posts (Inngest sleep); best-effort on immediate publishes.
   */
  delayMinutes?: DelayMinutes;
};

const firstCommentProperties: s.Shape<FirstComment> = {
  text: s.string(),
  overrides: s.optional(s.record(s.string(), s.string())),
  delayMinutes: s.optional(s.lazy(() => delayMinutesSchema)),
  _keysMap: {
    delayMinutes: "delay_minutes",
  },
};

export const firstCommentInternalSchema: Schema<FirstComment> =
  s.object<FirstComment>(firstCommentProperties);

export const firstCommentSchema: Schema<FirstComment> = s.lazySchema(() =>
  s.object<FirstComment>({
    ...firstCommentProperties,
    text: s.string().check(s.minLength(1), s.maxLength(2200)),
    overrides: s.optional(s.record(s.string(), s.string().check(s.minLength(1), s.maxLength(2200)))),
  }),
);

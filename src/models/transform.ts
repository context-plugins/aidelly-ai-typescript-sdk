import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captionModeSchema, type CaptionMode } from "./caption-mode.js";

export type Transform = {
  captionMode?: CaptionMode;
  captionTemplate?: string;
  hashtagSwap?: string[];
  appendUtm?: boolean;
  offsetSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformSchema: Schema<Transform> = s.object<Transform>(
  {
    captionMode: s.optional(s.lazy(() => captionModeSchema)),
    captionTemplate: s.optional(s.string()),
    hashtagSwap: s.optional(s.array(s.string())),
    appendUtm: s.optional(s.boolean()),
    offsetSeconds: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);

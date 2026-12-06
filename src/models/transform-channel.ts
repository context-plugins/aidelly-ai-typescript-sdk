import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captionModeSchema, type CaptionMode } from "./caption-mode.js";

export type TransformChannel = {
  captionMode?: CaptionMode;
  /** Custom caption for this channel */
  captionTemplate?: string;
  /** Hashtags to add or override */
  hashtagSwap?: string[];
  /** Add UTM parameters to links */
  appendUtm?: boolean;
  /** Media timing offset in seconds */
  offsetSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformChannelSchema: Schema<TransformChannel> = s.object<TransformChannel>(
  {
    captionMode: s.optional(s.lazy(() => captionModeSchema)),
    captionTemplate: s.optional(s.string()),
    hashtagSwap: s.optional(s.array(s.string())),
    appendUtm: s.optional(s.boolean()),
    offsetSeconds: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Default transformations for all channels */
export type DefaultsDestinationPresetsRequest = {
  captionTemplate?: string;
  appendUtm?: boolean;
  offsetSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultsDestinationPresetsRequestSchema: Schema<DefaultsDestinationPresetsRequest> =
  s.object<DefaultsDestinationPresetsRequest>(
    {
      captionTemplate: s.optional(s.string()),
      appendUtm: s.optional(s.boolean()),
      offsetSeconds: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );

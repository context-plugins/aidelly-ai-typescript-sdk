import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { presetDataSchema, type PresetData } from "./preset-data.js";

export type DataDestinationPresetsResponse = {
  preset?: PresetData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataDestinationPresetsResponseSchema: Schema<DataDestinationPresetsResponse> =
  s.object<DataDestinationPresetsResponse>(
    {
      preset: s.optional(s.lazy(() => presetDataSchema)),
    },
    { additionalProperties: s.json() },
  );

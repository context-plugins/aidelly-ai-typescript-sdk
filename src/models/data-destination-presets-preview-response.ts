import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { previewSchema, type Preview } from "./preview.js";

export type DataDestinationPresetsPreviewResponse = {
  preview?: Preview;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataDestinationPresetsPreviewResponseSchema: Schema<DataDestinationPresetsPreviewResponse> =
  s.object<DataDestinationPresetsPreviewResponse>(
    {
      preview: s.optional(s.lazy(() => previewSchema)),
    },
    { additionalProperties: s.json() },
  );

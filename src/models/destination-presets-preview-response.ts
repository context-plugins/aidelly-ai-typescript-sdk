import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataDestinationPresetsPreviewResponseSchema,
  type DataDestinationPresetsPreviewResponse,
} from "./data-destination-presets-preview-response.js";

export type DestinationPresetsPreviewResponse = {
  success?: boolean;
  data?: DataDestinationPresetsPreviewResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationPresetsPreviewResponseSchema: Schema<DestinationPresetsPreviewResponse> =
  s.object<DestinationPresetsPreviewResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataDestinationPresetsPreviewResponseSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

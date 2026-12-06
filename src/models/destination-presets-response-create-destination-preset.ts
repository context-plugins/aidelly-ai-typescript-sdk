import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataDestinationPresetsResponseSchema,
  type DataDestinationPresetsResponse,
} from "./data-destination-presets-response.js";

export type DestinationPresetsResponseCreateDestinationPreset = {
  success?: boolean;
  data?: DataDestinationPresetsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationPresetsResponseCreateDestinationPresetSchema: Schema<DestinationPresetsResponseCreateDestinationPreset> =
  s.object<DestinationPresetsResponseCreateDestinationPreset>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataDestinationPresetsResponseSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

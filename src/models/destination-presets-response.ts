import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicDestinationPresetsApiSchema,
  type DataAidellyPublicDestinationPresetsApi,
} from "./data-aidelly-public-destination-presets-api.js";

export type DestinationPresetsResponse = {
  success?: boolean;
  data?: DataAidellyPublicDestinationPresetsApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationPresetsResponseSchema: Schema<DestinationPresetsResponse> =
  s.object<DestinationPresetsResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataAidellyPublicDestinationPresetsApiSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

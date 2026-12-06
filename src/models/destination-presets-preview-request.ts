import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceInternalSchema, sourceSchema, type Source } from "./source.js";

export type DestinationPresetsPreviewRequest = {
  source: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const destinationPresetsPreviewRequestProperties: s.Shape<DestinationPresetsPreviewRequest> = {
  source: sourceInternalSchema,
};

export const destinationPresetsPreviewRequestInternalSchema: Schema<DestinationPresetsPreviewRequest> =
  s.object<DestinationPresetsPreviewRequest>(destinationPresetsPreviewRequestProperties, {
    additionalProperties: s.json(),
  });

export const destinationPresetsPreviewRequestSchema: Schema<DestinationPresetsPreviewRequest> = s.lazySchema(
  () =>
    s.object<DestinationPresetsPreviewRequest>(
      {
        ...destinationPresetsPreviewRequestProperties,
        source: sourceSchema,
      },
      { additionalProperties: s.json() },
    ),
);

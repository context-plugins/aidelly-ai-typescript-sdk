import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataMediaUploadEnvelopeInternalSchema,
  dataMediaUploadEnvelopeSchema,
  type DataMediaUploadEnvelope,
} from "./data-media-upload-envelope.js";

export type MediaUploadEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataMediaUploadEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mediaUploadEnvelopeProperties: s.Shape<MediaUploadEnvelope> = {
  success: s.defaulted(s.literal(true), true),
  requestId: s.string(),
  data: s.optional(s.lazy(() => dataMediaUploadEnvelopeInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const mediaUploadEnvelopeInternalSchema: Schema<MediaUploadEnvelope> = s.object<MediaUploadEnvelope>(
  mediaUploadEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const mediaUploadEnvelopeSchema: Schema<MediaUploadEnvelope> = s.lazySchema(() =>
  s.object<MediaUploadEnvelope>(
    {
      ...mediaUploadEnvelopeProperties,
      data: s.optional(s.lazy(() => dataMediaUploadEnvelopeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

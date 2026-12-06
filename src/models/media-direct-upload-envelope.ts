import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicMediaApiInternalSchema,
  dataAidellyPublicMediaApiSchema,
  type DataAidellyPublicMediaApi,
} from "./data-aidelly-public-media-api.js";

export type MediaDirectUploadEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataAidellyPublicMediaApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mediaDirectUploadEnvelopeProperties: s.Shape<MediaDirectUploadEnvelope> = {
  success: s.defaulted(s.literal(true), true),
  requestId: s.string(),
  data: s.optional(s.lazy(() => dataAidellyPublicMediaApiInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const mediaDirectUploadEnvelopeInternalSchema: Schema<MediaDirectUploadEnvelope> =
  s.object<MediaDirectUploadEnvelope>(mediaDirectUploadEnvelopeProperties, {
    additionalProperties: s.json(),
  });

export const mediaDirectUploadEnvelopeSchema: Schema<MediaDirectUploadEnvelope> = s.lazySchema(() =>
  s.object<MediaDirectUploadEnvelope>(
    {
      ...mediaDirectUploadEnvelopeProperties,
      data: s.optional(s.lazy(() => dataAidellyPublicMediaApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

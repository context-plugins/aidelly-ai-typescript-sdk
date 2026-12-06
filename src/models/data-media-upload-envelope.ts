import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uploadSchema, type Upload } from "./upload.js";

export type DataMediaUploadEnvelope = {
  mediaId?: string;
  bucket?: string;
  storagePath?: string;
  /** Stable readable URL to use in `content.media[].url` when creating posts. */
  readUrl?: string;
  upload?: Upload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataMediaUploadEnvelopeProperties: s.Shape<DataMediaUploadEnvelope> = {
  mediaId: s.optional(s.string()),
  bucket: s.optional(s.string()),
  storagePath: s.optional(s.string()),
  readUrl: s.optional(s.string()),
  upload: s.optional(s.lazy(() => uploadSchema)),
  _keysMap: {
    mediaId: "media_id",
    storagePath: "storage_path",
    readUrl: "read_url",
  },
};

export const dataMediaUploadEnvelopeInternalSchema: Schema<DataMediaUploadEnvelope> =
  s.object<DataMediaUploadEnvelope>(dataMediaUploadEnvelopeProperties, { additionalProperties: s.json() });

export const dataMediaUploadEnvelopeSchema: Schema<DataMediaUploadEnvelope> = s.lazySchema(() =>
  s.object<DataMediaUploadEnvelope>(
    {
      ...dataMediaUploadEnvelopeProperties,
      readUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAidellyPublicMediaApi = {
  mediaId?: string;
  bucket?: string;
  storagePath?: string;
  /** Stable readable URL to use in `content.media[].url` when creating posts. */
  readUrl?: string;
  contentType?: string;
  fileSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicMediaApiProperties: s.Shape<DataAidellyPublicMediaApi> = {
  mediaId: s.optional(s.string()),
  bucket: s.optional(s.string()),
  storagePath: s.optional(s.string()),
  readUrl: s.optional(s.string()),
  contentType: s.optional(s.string()),
  fileSize: s.optional(s.int()),
  _keysMap: {
    mediaId: "media_id",
    storagePath: "storage_path",
    readUrl: "read_url",
    contentType: "content_type",
    fileSize: "file_size",
  },
};

export const dataAidellyPublicMediaApiInternalSchema: Schema<DataAidellyPublicMediaApi> =
  s.object<DataAidellyPublicMediaApi>(dataAidellyPublicMediaApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicMediaApiSchema: Schema<DataAidellyPublicMediaApi> = s.lazySchema(() =>
  s.object<DataAidellyPublicMediaApi>(
    {
      ...dataAidellyPublicMediaApiProperties,
      readUrl: s.optional(s.string().check(s.url())),
      fileSize: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);

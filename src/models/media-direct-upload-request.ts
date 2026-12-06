import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type MediaDirectUploadRequest = {
  fileName: string;
  /** Required when using file_base64 or data_url. */
  contentType?: string;
  folder?: string;
  /** Base64-encoded file bytes. */
  fileBase64?: string;
  /** Data URL such as data:image/png;base64,... */
  dataUrl?: string;
  /** Public HTTPS URL to fetch server-side. */
  sourceUrl?: string;
};

const mediaDirectUploadRequestProperties: s.Shape<MediaDirectUploadRequest> = {
  fileName: s.string(),
  contentType: s.optional(s.string()),
  folder: s.optional(s.string()),
  fileBase64: s.optional(s.string()),
  dataUrl: s.optional(s.string()),
  sourceUrl: s.optional(s.string()),
  _keysMap: {
    fileName: "file_name",
    contentType: "content_type",
    fileBase64: "file_base64",
    dataUrl: "data_url",
    sourceUrl: "source_url",
  },
};

export const mediaDirectUploadRequestInternalSchema: Schema<MediaDirectUploadRequest> =
  s.object<MediaDirectUploadRequest>(mediaDirectUploadRequestProperties);

export const mediaDirectUploadRequestSchema: Schema<MediaDirectUploadRequest> = s.lazySchema(() =>
  s.object<MediaDirectUploadRequest>({
    ...mediaDirectUploadRequestProperties,
    fileName: s.string().check(s.minLength(1)),
    contentType: s.optional(s.string().check(s.minLength(3))),
    folder: s.optional(s.string().check(s.minLength(1), s.maxLength(100))),
    sourceUrl: s.optional(s.string().check(s.url())),
  }),
);

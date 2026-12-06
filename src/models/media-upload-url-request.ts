import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type MediaUploadUrlRequest = {
  fileName: string;
  contentType: string;
  /** Maximum 2 GB. */
  fileSize: number;
  folder?: string;
};

const mediaUploadUrlRequestProperties: s.Shape<MediaUploadUrlRequest> = {
  fileName: s.string(),
  contentType: s.string(),
  fileSize: s.int(),
  folder: s.optional(s.string()),
  _keysMap: {
    fileName: "file_name",
    contentType: "content_type",
    fileSize: "file_size",
  },
};

export const mediaUploadUrlRequestInternalSchema: Schema<MediaUploadUrlRequest> =
  s.object<MediaUploadUrlRequest>(mediaUploadUrlRequestProperties);

export const mediaUploadUrlRequestSchema: Schema<MediaUploadUrlRequest> = s.lazySchema(() =>
  s.object<MediaUploadUrlRequest>({
    ...mediaUploadUrlRequestProperties,
    fileName: s.string().check(s.minLength(1)),
    contentType: s.string().check(s.minLength(3)),
    fileSize: s.int().check(s.gte(1), s.lte(2147483648)),
    folder: s.optional(s.string().check(s.minLength(1), s.maxLength(100))),
  }),
);

import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contentTypeSchema, type ContentType } from "./content-type.js";

export type BrainDocumentsUploadUrlRequest = {
  fileName: string;
  contentType: ContentType;
  /** File size in bytes (10 MB max). */
  fileSize: number;
};

const brainDocumentsUploadUrlRequestProperties: s.Shape<BrainDocumentsUploadUrlRequest> = {
  fileName: s.string(),
  contentType: contentTypeSchema,
  fileSize: s.int(),
  _keysMap: {
    fileName: "file_name",
    contentType: "content_type",
    fileSize: "file_size",
  },
};

export const brainDocumentsUploadUrlRequestInternalSchema: Schema<BrainDocumentsUploadUrlRequest> =
  s.object<BrainDocumentsUploadUrlRequest>(brainDocumentsUploadUrlRequestProperties);

export const brainDocumentsUploadUrlRequestSchema: Schema<BrainDocumentsUploadUrlRequest> = s.lazySchema(() =>
  s.object<BrainDocumentsUploadUrlRequest>({
    ...brainDocumentsUploadUrlRequestProperties,
    fileName: s.string().check(s.minLength(1), s.maxLength(200)),
    fileSize: s.int().check(s.gte(1), s.lte(10485760)),
  }),
);

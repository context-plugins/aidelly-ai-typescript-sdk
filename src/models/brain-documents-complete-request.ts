import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  documentTypeVariantQhcmnoSchema,
  type DocumentTypeVariantQhcmno,
} from "./document-type-variant-qhcmno.js";

export type BrainDocumentsCompleteRequest = {
  title?: string;
  description?: string;
  documentType?: DocumentTypeVariantQhcmno;
  tags?: string[];
};

const brainDocumentsCompleteRequestProperties: s.Shape<BrainDocumentsCompleteRequest> = {
  title: s.optional(s.string()),
  description: s.optional(s.string()),
  documentType: s.optional(s.lazy(() => documentTypeVariantQhcmnoSchema)),
  tags: s.optional(s.array(s.string())),
  _keysMap: {
    documentType: "document_type",
  },
};

export const brainDocumentsCompleteRequestInternalSchema: Schema<BrainDocumentsCompleteRequest> =
  s.object<BrainDocumentsCompleteRequest>(brainDocumentsCompleteRequestProperties);

export const brainDocumentsCompleteRequestSchema: Schema<BrainDocumentsCompleteRequest> = s.lazySchema(() =>
  s.object<BrainDocumentsCompleteRequest>({
    ...brainDocumentsCompleteRequestProperties,
    title: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
    description: s.optional(s.string().check(s.maxLength(2000))),
    tags: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(20))),
  }),
);

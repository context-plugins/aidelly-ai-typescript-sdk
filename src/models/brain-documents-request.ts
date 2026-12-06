import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  documentTypeVariantQhcmnoSchema,
  type DocumentTypeVariantQhcmno,
} from "./document-type-variant-qhcmno.js";

export type BrainDocumentsRequest = {
  /** Document text. Supply exactly one of text or source_url. */
  text?: string;
  /**
   * Public http(s) URL of a PDF, DOCX, TXT or Markdown file (10 MB max). Web pages (HTML) are not
   * accepted; send their text as text instead.
   */
  sourceUrl?: string;
  title?: string;
  description?: string;
  documentType?: DocumentTypeVariantQhcmno;
  tags?: string[];
};

const brainDocumentsRequestProperties: s.Shape<BrainDocumentsRequest> = {
  text: s.optional(s.string()),
  sourceUrl: s.optional(s.string()),
  title: s.optional(s.string()),
  description: s.optional(s.string()),
  documentType: s.optional(s.lazy(() => documentTypeVariantQhcmnoSchema)),
  tags: s.optional(s.array(s.string())),
  _keysMap: {
    sourceUrl: "source_url",
    documentType: "document_type",
  },
};

export const brainDocumentsRequestInternalSchema: Schema<BrainDocumentsRequest> =
  s.object<BrainDocumentsRequest>(brainDocumentsRequestProperties);

export const brainDocumentsRequestSchema: Schema<BrainDocumentsRequest> = s.lazySchema(() =>
  s.object<BrainDocumentsRequest>({
    ...brainDocumentsRequestProperties,
    text: s.optional(s.string().check(s.minLength(1), s.maxLength(50000))),
    sourceUrl: s.optional(s.string().check(s.maxLength(2048), s.url())),
    title: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
    description: s.optional(s.string().check(s.maxLength(2000))),
    tags: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(20))),
  }),
);

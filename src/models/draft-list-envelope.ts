import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicDraftsApiInternalSchema,
  dataAidellyPublicDraftsApiSchema,
  type DataAidellyPublicDraftsApi,
} from "./data-aidelly-public-drafts-api.js";

export type DraftListEnvelope = {
  success: boolean;
  requestId: string;
  data?: DataAidellyPublicDraftsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const draftListEnvelopeProperties: s.Shape<DraftListEnvelope> = {
  success: s.boolean(),
  requestId: s.string(),
  data: s.optional(s.lazy(() => dataAidellyPublicDraftsApiInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const draftListEnvelopeInternalSchema: Schema<DraftListEnvelope> = s.object<DraftListEnvelope>(
  draftListEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const draftListEnvelopeSchema: Schema<DraftListEnvelope> = s.lazySchema(() =>
  s.object<DraftListEnvelope>(
    {
      ...draftListEnvelopeProperties,
      data: s.optional(s.lazy(() => dataAidellyPublicDraftsApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

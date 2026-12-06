import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataDraftEnvelopeInternalSchema,
  dataDraftEnvelopeSchema,
  type DataDraftEnvelope,
} from "./data-draft-envelope.js";

export type DraftEnvelope = {
  success: boolean;
  requestId: string;
  data?: DataDraftEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const draftEnvelopeProperties: s.Shape<DraftEnvelope> = {
  success: s.boolean(),
  requestId: s.string(),
  data: s.optional(s.lazy(() => dataDraftEnvelopeInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const draftEnvelopeInternalSchema: Schema<DraftEnvelope> = s.object<DraftEnvelope>(
  draftEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const draftEnvelopeSchema: Schema<DraftEnvelope> = s.lazySchema(() =>
  s.object<DraftEnvelope>(
    {
      ...draftEnvelopeProperties,
      data: s.optional(s.lazy(() => dataDraftEnvelopeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

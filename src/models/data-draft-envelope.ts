import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { draftInternalSchema, draftSchema, type Draft } from "./draft.js";

export type DataDraftEnvelope = {
  draft?: Draft;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataDraftEnvelopeProperties: s.Shape<DataDraftEnvelope> = {
  draft: s.optional(s.lazy(() => draftInternalSchema)),
};

export const dataDraftEnvelopeInternalSchema: Schema<DataDraftEnvelope> = s.object<DataDraftEnvelope>(
  dataDraftEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const dataDraftEnvelopeSchema: Schema<DataDraftEnvelope> = s.lazySchema(() =>
  s.object<DataDraftEnvelope>(
    {
      ...dataDraftEnvelopeProperties,
      draft: s.optional(s.lazy(() => draftSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

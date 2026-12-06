import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ideaCardInternalSchema, ideaCardSchema, type IdeaCard } from "./idea-card.js";

export type DataIdeaListEnvelope = {
  ideas: IdeaCard[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataIdeaListEnvelopeProperties: s.Shape<DataIdeaListEnvelope> = {
  ideas: s.array(s.lazy(() => ideaCardInternalSchema)),
};

export const dataIdeaListEnvelopeInternalSchema: Schema<DataIdeaListEnvelope> =
  s.object<DataIdeaListEnvelope>(dataIdeaListEnvelopeProperties, { additionalProperties: s.json() });

export const dataIdeaListEnvelopeSchema: Schema<DataIdeaListEnvelope> = s.lazySchema(() =>
  s.object<DataIdeaListEnvelope>(
    {
      ...dataIdeaListEnvelopeProperties,
      ideas: s.array(s.lazy(() => ideaCardSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

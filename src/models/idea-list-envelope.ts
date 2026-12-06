import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataIdeaListEnvelopeInternalSchema,
  dataIdeaListEnvelopeSchema,
  type DataIdeaListEnvelope,
} from "./data-idea-list-envelope.js";

export type IdeaListEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data: DataIdeaListEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ideaListEnvelopeProperties: s.Shape<IdeaListEnvelope> = {
  success: s.defaulted(s.literal(true), true),
  requestId: s.string(),
  data: dataIdeaListEnvelopeInternalSchema,
  _keysMap: {
    requestId: "request_id",
  },
};

export const ideaListEnvelopeInternalSchema: Schema<IdeaListEnvelope> = s.object<IdeaListEnvelope>(
  ideaListEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const ideaListEnvelopeSchema: Schema<IdeaListEnvelope> = s.lazySchema(() =>
  s.object<IdeaListEnvelope>(
    {
      ...ideaListEnvelopeProperties,
      data: dataIdeaListEnvelopeSchema,
    },
    { additionalProperties: s.json() },
  ),
);

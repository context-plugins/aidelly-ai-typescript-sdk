import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicIdeasApiInternalSchema,
  dataAidellyPublicIdeasApiSchema,
  type DataAidellyPublicIdeasApi,
} from "./data-aidelly-public-ideas-api.js";

export type IdeaEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data: DataAidellyPublicIdeasApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ideaEnvelopeProperties: s.Shape<IdeaEnvelope> = {
  success: s.defaulted(s.literal(true), true),
  requestId: s.string(),
  data: dataAidellyPublicIdeasApiInternalSchema,
  _keysMap: {
    requestId: "request_id",
  },
};

export const ideaEnvelopeInternalSchema: Schema<IdeaEnvelope> = s.object<IdeaEnvelope>(
  ideaEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const ideaEnvelopeSchema: Schema<IdeaEnvelope> = s.lazySchema(() =>
  s.object<IdeaEnvelope>(
    {
      ...ideaEnvelopeProperties,
      data: dataAidellyPublicIdeasApiSchema,
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicPostsApiInternalSchema,
  dataAidellyPublicPostsApiSchema,
  type DataAidellyPublicPostsApi,
} from "./data-aidelly-public-posts-api.js";

export type PostEnvelope = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: DataAidellyPublicPostsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const postEnvelopeProperties: s.Shape<PostEnvelope> = {
  success: s.defaulted(s.literal(true), true),
  requestId: s.string(),
  data: s.optional(s.lazy(() => dataAidellyPublicPostsApiInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const postEnvelopeInternalSchema: Schema<PostEnvelope> = s.object<PostEnvelope>(
  postEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const postEnvelopeSchema: Schema<PostEnvelope> = s.lazySchema(() =>
  s.object<PostEnvelope>(
    {
      ...postEnvelopeProperties,
      data: s.optional(s.lazy(() => dataAidellyPublicPostsApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

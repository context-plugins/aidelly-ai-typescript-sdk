import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorWithDetailsInternalSchema,
  errorWithDetailsSchema,
  type ErrorWithDetails,
} from "./error-with-details.js";

export type ErrorEnvelopeAidellyPublicPostsApi = {
  /** @default false */
  success?: false;
  requestId: string;
  error: ErrorWithDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorEnvelopeAidellyPublicPostsApiProperties: s.Shape<ErrorEnvelopeAidellyPublicPostsApi> = {
  success: s.defaulted(s.literal(false), false),
  requestId: s.string(),
  error: errorWithDetailsInternalSchema,
  _keysMap: {
    requestId: "request_id",
  },
};

export const errorEnvelopeAidellyPublicPostsApiInternalSchema: Schema<ErrorEnvelopeAidellyPublicPostsApi> =
  s.object<ErrorEnvelopeAidellyPublicPostsApi>(errorEnvelopeAidellyPublicPostsApiProperties, {
    additionalProperties: s.json(),
  });

export const errorEnvelopeAidellyPublicPostsApiSchema: Schema<ErrorEnvelopeAidellyPublicPostsApi> =
  s.lazySchema(() =>
    s.object<ErrorEnvelopeAidellyPublicPostsApi>(
      {
        ...errorEnvelopeAidellyPublicPostsApiProperties,
        error: errorWithDetailsSchema,
      },
      { additionalProperties: s.json() },
    ),
  );

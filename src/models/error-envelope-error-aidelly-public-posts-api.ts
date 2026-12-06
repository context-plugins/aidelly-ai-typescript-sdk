import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorWithDetailsInternalSchema,
  errorWithDetailsSchema,
  type ErrorWithDetails,
} from "./error-with-details.js";

export type ErrorEnvelopeErrorAidellyPublicPostsApi = {
  /** @default false */
  success?: false;
  requestId: string;
  error: ErrorWithDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorEnvelopeErrorAidellyPublicPostsApiProperties: s.Shape<ErrorEnvelopeErrorAidellyPublicPostsApi> = {
  success: s.defaulted(s.literal(false), false),
  requestId: s.string(),
  error: errorWithDetailsInternalSchema,
  _keysMap: {
    requestId: "request_id",
  },
};

export const errorEnvelopeErrorAidellyPublicPostsApiInternalSchema: Schema<ErrorEnvelopeErrorAidellyPublicPostsApi> =
  s.object<ErrorEnvelopeErrorAidellyPublicPostsApi>(errorEnvelopeErrorAidellyPublicPostsApiProperties, {
    additionalProperties: s.json(),
  });

export const errorEnvelopeErrorAidellyPublicPostsApiSchema: Schema<ErrorEnvelopeErrorAidellyPublicPostsApi> =
  s.lazySchema(() =>
    s.object<ErrorEnvelopeErrorAidellyPublicPostsApi>(
      {
        ...errorEnvelopeErrorAidellyPublicPostsApiProperties,
        error: errorWithDetailsSchema,
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicClientReviewLinksApiInternalSchema,
  dataAidellyPublicClientReviewLinksApiSchema,
  type DataAidellyPublicClientReviewLinksApi,
} from "./data-aidelly-public-client-review-links-api.js";

export type ClientReviewLinksResponse = {
  success?: boolean;
  data?: DataAidellyPublicClientReviewLinksApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const clientReviewLinksResponseProperties: s.Shape<ClientReviewLinksResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataAidellyPublicClientReviewLinksApiInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const clientReviewLinksResponseInternalSchema: Schema<ClientReviewLinksResponse> =
  s.object<ClientReviewLinksResponse>(clientReviewLinksResponseProperties, {
    additionalProperties: s.json(),
  });

export const clientReviewLinksResponseSchema: Schema<ClientReviewLinksResponse> = s.lazySchema(() =>
  s.object<ClientReviewLinksResponse>(
    {
      ...clientReviewLinksResponseProperties,
      data: s.optional(s.lazy(() => dataAidellyPublicClientReviewLinksApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

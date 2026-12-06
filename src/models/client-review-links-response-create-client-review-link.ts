import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataClientReviewLinksResponseInternalSchema,
  dataClientReviewLinksResponseSchema,
  type DataClientReviewLinksResponse,
} from "./data-client-review-links-response.js";

export type ClientReviewLinksResponseCreateClientReviewLink = {
  success?: boolean;
  data?: DataClientReviewLinksResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const clientReviewLinksResponseCreateClientReviewLinkProperties: s.Shape<ClientReviewLinksResponseCreateClientReviewLink> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataClientReviewLinksResponseInternalSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  };

export const clientReviewLinksResponseCreateClientReviewLinkInternalSchema: Schema<ClientReviewLinksResponseCreateClientReviewLink> =
  s.object<ClientReviewLinksResponseCreateClientReviewLink>(
    clientReviewLinksResponseCreateClientReviewLinkProperties,
    { additionalProperties: s.json() },
  );

export const clientReviewLinksResponseCreateClientReviewLinkSchema: Schema<ClientReviewLinksResponseCreateClientReviewLink> =
  s.lazySchema(() =>
    s.object<ClientReviewLinksResponseCreateClientReviewLink>(
      {
        ...clientReviewLinksResponseCreateClientReviewLinkProperties,
        data: s.optional(s.lazy(() => dataClientReviewLinksResponseSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

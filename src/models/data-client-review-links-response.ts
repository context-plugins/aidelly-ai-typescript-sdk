import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkDataInternalSchema, linkDataSchema, type LinkData } from "./link-data.js";

export type DataClientReviewLinksResponse = {
  link?: LinkData;
  /** Raw portal token, returned exactly once */
  token?: string;
  /** Full portal URL that clients navigate to */
  portalUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataClientReviewLinksResponseProperties: s.Shape<DataClientReviewLinksResponse> = {
  link: s.optional(s.lazy(() => linkDataInternalSchema)),
  token: s.optional(s.string()),
  portalUrl: s.optional(s.string()),
  _keysMap: {
    portalUrl: "portal_url",
  },
};

export const dataClientReviewLinksResponseInternalSchema: Schema<DataClientReviewLinksResponse> =
  s.object<DataClientReviewLinksResponse>(dataClientReviewLinksResponseProperties, {
    additionalProperties: s.json(),
  });

export const dataClientReviewLinksResponseSchema: Schema<DataClientReviewLinksResponse> = s.lazySchema(() =>
  s.object<DataClientReviewLinksResponse>(
    {
      ...dataClientReviewLinksResponseProperties,
      link: s.optional(s.lazy(() => linkDataSchema)),
      portalUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

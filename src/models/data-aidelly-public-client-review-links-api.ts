import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkInternalSchema, linkSchema, type Link } from "./link.js";

export type DataAidellyPublicClientReviewLinksApi = {
  links?: Link[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicClientReviewLinksApiProperties: s.Shape<DataAidellyPublicClientReviewLinksApi> = {
  links: s.optional(s.array(s.lazy(() => linkInternalSchema))),
};

export const dataAidellyPublicClientReviewLinksApiInternalSchema: Schema<DataAidellyPublicClientReviewLinksApi> =
  s.object<DataAidellyPublicClientReviewLinksApi>(dataAidellyPublicClientReviewLinksApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicClientReviewLinksApiSchema: Schema<DataAidellyPublicClientReviewLinksApi> =
  s.lazySchema(() =>
    s.object<DataAidellyPublicClientReviewLinksApi>(
      {
        ...dataAidellyPublicClientReviewLinksApiProperties,
        links: s.optional(s.array(s.lazy(() => linkSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );

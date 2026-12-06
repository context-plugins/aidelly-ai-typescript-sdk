import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicLinksApiSchema,
  type DataAidellyPublicLinksApi,
} from "./data-aidelly-public-links-api.js";

export type LinksResponse = {
  success?: boolean;
  data?: DataAidellyPublicLinksApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksResponseSchema: Schema<LinksResponse> = s.object<LinksResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataAidellyPublicLinksApiSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

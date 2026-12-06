import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientReviewLinksResponseRevokeClientReviewLink = {
  success?: boolean;
  data?: Record<string, unknown>;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientReviewLinksResponseRevokeClientReviewLinkSchema: Schema<ClientReviewLinksResponseRevokeClientReviewLink> =
  s.object<ClientReviewLinksResponseRevokeClientReviewLink>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.record(s.string(), s.unknown())),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

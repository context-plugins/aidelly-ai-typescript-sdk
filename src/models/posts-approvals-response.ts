import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicPostApprovalsApiSchema,
  type DataAidellyPublicPostApprovalsApi,
} from "./data-aidelly-public-post-approvals-api.js";

export type PostsApprovalsResponse = {
  success?: boolean;
  data?: DataAidellyPublicPostApprovalsApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postsApprovalsResponseSchema: Schema<PostsApprovalsResponse> = s.object<PostsApprovalsResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataAidellyPublicPostApprovalsApiSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

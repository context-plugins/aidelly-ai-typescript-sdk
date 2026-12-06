import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorAidellyPublicPostsApiSchema,
  type ErrorAidellyPublicPostsApi,
} from "./error-aidelly-public-posts-api.js";
import { publicPostSchema, type PublicPost } from "./public-post.js";
import {
  statusAidellyPublicPostsApiSchema,
  type StatusAidellyPublicPostsApi,
} from "./status-aidelly-public-posts-api.js";

export type Result = {
  /** Zero-based position in the request `posts` array. */
  index: number;
  status: StatusAidellyPublicPostsApi;
  post?: PublicPost;
  error?: ErrorAidellyPublicPostsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultSchema: Schema<Result> = s.object<Result>(
  {
    index: s.int(),
    status: statusAidellyPublicPostsApiSchema,
    post: s.optional(s.lazy(() => publicPostSchema)),
    error: s.optional(s.lazy(() => errorAidellyPublicPostsApiSchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  createPostRequestInternalSchema,
  createPostRequestSchema,
  type CreatePostRequest,
} from "./create-post-request.js";

export type PostsBulkRequest = {
  /** Posts to create. Max 50 per request. */
  posts: CreatePostRequest[];
};

const postsBulkRequestProperties: s.Shape<PostsBulkRequest> = {
  posts: s.array(s.lazy(() => createPostRequestInternalSchema)),
};

export const postsBulkRequestInternalSchema: Schema<PostsBulkRequest> =
  s.object<PostsBulkRequest>(postsBulkRequestProperties);

export const postsBulkRequestSchema: Schema<PostsBulkRequest> = s.lazySchema(() =>
  s.object<PostsBulkRequest>({
    ...postsBulkRequestProperties,
    posts: s.array(s.lazy(() => createPostRequestSchema)).check(s.minLength(1), s.maxLength(50)),
  }),
);

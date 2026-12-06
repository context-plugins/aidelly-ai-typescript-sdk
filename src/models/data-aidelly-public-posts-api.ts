import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryInternalSchema, deliverySchema, type Delivery } from "./delivery.js";
import { modeSchema, type Mode } from "./mode.js";
import { publicPostSchema, type PublicPost } from "./public-post.js";

export type DataAidellyPublicPostsApi = {
  mode?: Mode;
  requiresApproval?: boolean;
  delivery?: Delivery;
  post?: PublicPost;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataAidellyPublicPostsApiProperties: s.Shape<DataAidellyPublicPostsApi> = {
  mode: s.optional(s.lazy(() => modeSchema)),
  requiresApproval: s.optional(s.boolean()),
  delivery: s.optional(s.lazy(() => deliveryInternalSchema)),
  post: s.optional(s.lazy(() => publicPostSchema)),
  _keysMap: {
    requiresApproval: "requires_approval",
  },
};

export const dataAidellyPublicPostsApiInternalSchema: Schema<DataAidellyPublicPostsApi> =
  s.object<DataAidellyPublicPostsApi>(dataAidellyPublicPostsApiProperties, {
    additionalProperties: s.json(),
  });

export const dataAidellyPublicPostsApiSchema: Schema<DataAidellyPublicPostsApi> = s.lazySchema(() =>
  s.object<DataAidellyPublicPostsApi>(
    {
      ...dataAidellyPublicPostsApiProperties,
      delivery: s.optional(s.lazy(() => deliverySchema)),
    },
    { additionalProperties: s.json() },
  ),
);

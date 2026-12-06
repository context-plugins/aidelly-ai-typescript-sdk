import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentTypeAidellyPublicQueuesApiSchema,
  type ContentTypeAidellyPublicQueuesApi,
} from "./content-type-aidelly-public-queues-api.js";

export type Item = {
  /** Type of content being queued */
  contentType: ContentTypeAidellyPublicQueuesApi;
  /** ID of the content item */
  contentId: string;
  /** Optional custom caption to override content default */
  captionOverride?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemProperties: s.Shape<Item> = {
  contentType: contentTypeAidellyPublicQueuesApiSchema,
  contentId: s.string(),
  captionOverride: s.optional(s.string()),
};

export const itemInternalSchema: Schema<Item> = s.object<Item>(itemProperties, {
  additionalProperties: s.json(),
});

export const itemSchema: Schema<Item> = s.lazySchema(() =>
  s.object<Item>(
    {
      ...itemProperties,
      contentId: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemInternalSchema, itemSchema, type Item } from "./item.js";

export type QueuesItemsRequest = {
  items: Item[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const queuesItemsRequestProperties: s.Shape<QueuesItemsRequest> = {
  items: s.array(s.lazy(() => itemInternalSchema)),
};

export const queuesItemsRequestInternalSchema: Schema<QueuesItemsRequest> = s.object<QueuesItemsRequest>(
  queuesItemsRequestProperties,
  { additionalProperties: s.json() },
);

export const queuesItemsRequestSchema: Schema<QueuesItemsRequest> = s.lazySchema(() =>
  s.object<QueuesItemsRequest>(
    {
      ...queuesItemsRequestProperties,
      items: s.array(s.lazy(() => itemSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);

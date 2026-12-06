import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemDataSchema, type ItemData } from "./item-data.js";

export type DataQueuesItemsResponse = {
  items?: ItemData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataQueuesItemsResponseSchema: Schema<DataQueuesItemsResponse> =
  s.object<DataQueuesItemsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => itemDataSchema))),
    },
    { additionalProperties: s.json() },
  );

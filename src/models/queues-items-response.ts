import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataQueuesItemsResponseSchema, type DataQueuesItemsResponse } from "./data-queues-items-response.js";

export type QueuesItemsResponse = {
  success?: boolean;
  data?: DataQueuesItemsResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesItemsResponseSchema: Schema<QueuesItemsResponse> = s.object<QueuesItemsResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataQueuesItemsResponseSchema)),
    requestId: s.optional(s.string()),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

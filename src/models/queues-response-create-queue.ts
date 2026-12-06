import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataQueuesResponseSchema, type DataQueuesResponse } from "./data-queues-response.js";

export type QueuesResponseCreateQueue = {
  success?: boolean;
  data?: DataQueuesResponse;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesResponseCreateQueueSchema: Schema<QueuesResponseCreateQueue> =
  s.object<QueuesResponseCreateQueue>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataQueuesResponseSchema)),
      requestId: s.optional(s.string()),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

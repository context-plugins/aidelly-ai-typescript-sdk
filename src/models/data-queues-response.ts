import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueDataSchema, type QueueData } from "./queue-data.js";

export type DataQueuesResponse = {
  queue?: QueueData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataQueuesResponseSchema: Schema<DataQueuesResponse> = s.object<DataQueuesResponse>(
  {
    queue: s.optional(s.lazy(() => queueDataSchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicQueuesApiInternalSchema,
  dataAidellyPublicQueuesApiSchema,
  type DataAidellyPublicQueuesApi,
} from "./data-aidelly-public-queues-api.js";

export type QueuesResponse = {
  success?: boolean;
  data?: DataAidellyPublicQueuesApi;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const queuesResponseProperties: s.Shape<QueuesResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataAidellyPublicQueuesApiInternalSchema)),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
};

export const queuesResponseInternalSchema: Schema<QueuesResponse> = s.object<QueuesResponse>(
  queuesResponseProperties,
  { additionalProperties: s.json() },
);

export const queuesResponseSchema: Schema<QueuesResponse> = s.lazySchema(() =>
  s.object<QueuesResponse>(
    {
      ...queuesResponseProperties,
      data: s.optional(s.lazy(() => dataAidellyPublicQueuesApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

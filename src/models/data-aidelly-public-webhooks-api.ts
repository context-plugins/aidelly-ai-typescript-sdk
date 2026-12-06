import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAidellyPublicWebhooksApi = {
  webhook?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicWebhooksApiSchema: Schema<DataAidellyPublicWebhooksApi> =
  s.object<DataAidellyPublicWebhooksApi>(
    {
      webhook: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAidellyPublicConnectionsApi = {
  connections?: Record<string, unknown>[];
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicConnectionsApiSchema: Schema<DataAidellyPublicConnectionsApi> =
  s.object<DataAidellyPublicConnectionsApi>(
    {
      connections: s.optional(s.array(s.record(s.string(), s.unknown()))),
      count: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

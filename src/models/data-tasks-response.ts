import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataTasksResponse = {
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTasksResponseSchema: Schema<DataTasksResponse> = s.object<DataTasksResponse>(
  {
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

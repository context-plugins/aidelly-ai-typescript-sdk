import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTasksResponseSchema, type DataTasksResponse } from "./data-tasks-response.js";

export type TasksResponse = {
  success?: boolean;
  requestId?: string;
  data?: DataTasksResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasksResponseSchema: Schema<TasksResponse> = s.object<TasksResponse>(
  {
    success: s.optional(s.boolean()),
    requestId: s.optional(s.string()),
    data: s.optional(s.lazy(() => dataTasksResponseSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

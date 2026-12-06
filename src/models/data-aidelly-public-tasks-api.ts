import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskSchema, type Task } from "./task.js";

export type DataAidellyPublicTasksApi = {
  task?: Task;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicTasksApiSchema: Schema<DataAidellyPublicTasksApi> =
  s.object<DataAidellyPublicTasksApi>(
    {
      task: s.optional(s.lazy(() => taskSchema)),
    },
    { additionalProperties: s.json() },
  );

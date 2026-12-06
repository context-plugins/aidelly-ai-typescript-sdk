import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Task status. */
export const StatusTasksRequestUpdateTask = {
  Todo: "todo",
  InProgress: "in_progress",
  Blocked: "blocked",
  Done: "done",
  Canceled: "canceled",
} as const;
export type StatusTasksRequestUpdateTask =
  | (typeof StatusTasksRequestUpdateTask)[keyof typeof StatusTasksRequestUpdateTask]
  | (string & {});

export const statusTasksRequestUpdateTaskSchema: EnumSchema<StatusTasksRequestUpdateTask> =
  s.enumOf<StatusTasksRequestUpdateTask>(StatusTasksRequestUpdateTask);

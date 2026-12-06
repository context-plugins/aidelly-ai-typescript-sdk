import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Task priority. */
export const PriorityTasksRequestUpdateTask = {
  Low: "low",
  Normal: "normal",
  High: "high",
  Urgent: "urgent",
} as const;
export type PriorityTasksRequestUpdateTask =
  | (typeof PriorityTasksRequestUpdateTask)[keyof typeof PriorityTasksRequestUpdateTask]
  | (string & {});

export const priorityTasksRequestUpdateTaskSchema: EnumSchema<PriorityTasksRequestUpdateTask> =
  s.enumOf<PriorityTasksRequestUpdateTask>(PriorityTasksRequestUpdateTask);

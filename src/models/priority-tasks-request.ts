import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Task priority (default "normal"). */
export const PriorityTasksRequest = {
  Low: "low",
  Normal: "normal",
  High: "high",
  Urgent: "urgent",
} as const;
export type PriorityTasksRequest =
  | (typeof PriorityTasksRequest)[keyof typeof PriorityTasksRequest]
  | (string & {});

export const priorityTasksRequestSchema: EnumSchema<PriorityTasksRequest> =
  s.enumOf<PriorityTasksRequest>(PriorityTasksRequest);

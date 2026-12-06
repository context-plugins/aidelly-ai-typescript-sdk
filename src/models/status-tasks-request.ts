import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Task status (default "todo"). */
export const StatusTasksRequest = {
  Todo: "todo",
  InProgress: "in_progress",
  Blocked: "blocked",
  Done: "done",
  Canceled: "canceled",
} as const;
export type StatusTasksRequest = (typeof StatusTasksRequest)[keyof typeof StatusTasksRequest] | (string & {});

export const statusTasksRequestSchema: EnumSchema<StatusTasksRequest> =
  s.enumOf<StatusTasksRequest>(StatusTasksRequest);

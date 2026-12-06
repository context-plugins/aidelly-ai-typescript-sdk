import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAidellyPublicTasksApi = {
  Todo: "todo",
  InProgress: "in_progress",
  Blocked: "blocked",
  Done: "done",
  Canceled: "canceled",
} as const;
export type StatusAidellyPublicTasksApi =
  | (typeof StatusAidellyPublicTasksApi)[keyof typeof StatusAidellyPublicTasksApi]
  | (string & {});

export const statusAidellyPublicTasksApiSchema: EnumSchema<StatusAidellyPublicTasksApi> =
  s.enumOf<StatusAidellyPublicTasksApi>(StatusAidellyPublicTasksApi);

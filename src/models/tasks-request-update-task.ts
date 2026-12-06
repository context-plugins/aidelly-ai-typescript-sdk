import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  priorityTasksRequestUpdateTaskSchema,
  type PriorityTasksRequestUpdateTask,
} from "./priority-tasks-request-update-task.js";
import {
  statusTasksRequestUpdateTaskSchema,
  type StatusTasksRequestUpdateTask,
} from "./status-tasks-request-update-task.js";

export type TasksRequestUpdateTask = {
  /** Task title. */
  title?: string;
  /** Task description. */
  description?: string | null;
  /** Task status. */
  status?: StatusTasksRequestUpdateTask;
  /** Task priority. */
  priority?: PriorityTasksRequestUpdateTask;
  /** UUID of assignee (must be an active workspace member). */
  assigneeUserId?: string | null;
  /** ISO 8601 due date/time. */
  dueAt?: Date | null;
  /** UUID of linked post (mutually exclusive with linked_idea_id). */
  linkedPostId?: string | null;
  /** UUID of linked idea (mutually exclusive with linked_post_id). */
  linkedIdeaId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tasksRequestUpdateTaskProperties: s.Shape<TasksRequestUpdateTask> = {
  title: s.optional(s.string()),
  description: s.optionalNullable(s.string()),
  status: s.optional(s.lazy(() => statusTasksRequestUpdateTaskSchema)),
  priority: s.optional(s.lazy(() => priorityTasksRequestUpdateTaskSchema)),
  assigneeUserId: s.optionalNullable(s.string()),
  dueAt: s.optionalNullable(s.dateTime()),
  linkedPostId: s.optionalNullable(s.string()),
  linkedIdeaId: s.optionalNullable(s.string()),
  _keysMap: {
    assigneeUserId: "assignee_user_id",
    dueAt: "due_at",
    linkedPostId: "linked_post_id",
    linkedIdeaId: "linked_idea_id",
  },
};

export const tasksRequestUpdateTaskInternalSchema: Schema<TasksRequestUpdateTask> =
  s.object<TasksRequestUpdateTask>(tasksRequestUpdateTaskProperties, { additionalProperties: s.json() });

export const tasksRequestUpdateTaskSchema: Schema<TasksRequestUpdateTask> = s.lazySchema(() =>
  s.object<TasksRequestUpdateTask>(
    {
      ...tasksRequestUpdateTaskProperties,
      title: s.optional(s.string().check(s.minLength(1), s.maxLength(500))),
      description: s.optionalNullable(s.string().check(s.maxLength(20000))),
    },
    { additionalProperties: s.json() },
  ),
);

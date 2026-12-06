import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priorityTasksRequestSchema, type PriorityTasksRequest } from "./priority-tasks-request.js";
import { statusTasksRequestSchema, type StatusTasksRequest } from "./status-tasks-request.js";

export type TasksRequest = {
  /** Task title. */
  title: string;
  /** Task description. */
  description?: string | null;
  /** Task status (default "todo"). */
  status?: StatusTasksRequest;
  /** Task priority (default "normal"). */
  priority?: PriorityTasksRequest;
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

const tasksRequestProperties: s.Shape<TasksRequest> = {
  title: s.string(),
  description: s.optionalNullable(s.string()),
  status: s.optional(s.lazy(() => statusTasksRequestSchema)),
  priority: s.optional(s.lazy(() => priorityTasksRequestSchema)),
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

export const tasksRequestInternalSchema: Schema<TasksRequest> = s.object<TasksRequest>(
  tasksRequestProperties,
  { additionalProperties: s.json() },
);

export const tasksRequestSchema: Schema<TasksRequest> = s.lazySchema(() =>
  s.object<TasksRequest>(
    {
      ...tasksRequestProperties,
      title: s.string().check(s.minLength(1), s.maxLength(500)),
      description: s.optionalNullable(s.string().check(s.maxLength(20000))),
    },
    { additionalProperties: s.json() },
  ),
);

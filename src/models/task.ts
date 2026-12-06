import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prioritySchema, type Priority } from "./priority.js";
import {
  sourceAidellyPublicTasksApiSchema,
  type SourceAidellyPublicTasksApi,
} from "./source-aidelly-public-tasks-api.js";
import {
  statusAidellyPublicTasksApiSchema,
  type StatusAidellyPublicTasksApi,
} from "./status-aidelly-public-tasks-api.js";

export type Task = {
  id: string;
  title: string;
  description?: string | null;
  status: StatusAidellyPublicTasksApi;
  priority: Priority;
  assigneeUserId?: string | null;
  dueAt?: Date | null;
  linkedPostId?: string | null;
  linkedIdeaId?: string | null;
  source?: SourceAidellyPublicTasksApi;
  createdByUserId?: string;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskSchema: Schema<Task> = s.object<Task>(
  {
    id: s.string(),
    title: s.string(),
    description: s.optionalNullable(s.string()),
    status: statusAidellyPublicTasksApiSchema,
    priority: prioritySchema,
    assigneeUserId: s.optionalNullable(s.string()),
    dueAt: s.optionalNullable(s.dateTime()),
    linkedPostId: s.optionalNullable(s.string()),
    linkedIdeaId: s.optionalNullable(s.string()),
    source: s.optional(s.lazy(() => sourceAidellyPublicTasksApiSchema)),
    createdByUserId: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    completedAt: s.optionalNullable(s.dateTime()),
    _keysMap: {
      assigneeUserId: "assignee_user_id",
      dueAt: "due_at",
      linkedPostId: "linked_post_id",
      linkedIdeaId: "linked_idea_id",
      createdByUserId: "created_by_user_id",
      createdAt: "created_at",
      updatedAt: "updated_at",
      completedAt: "completed_at",
    },
  },
  { additionalProperties: s.json() },
);

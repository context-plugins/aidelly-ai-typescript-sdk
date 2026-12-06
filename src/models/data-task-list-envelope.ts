import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paginationAidellyPublicTasksApiInternalSchema,
  paginationAidellyPublicTasksApiSchema,
  type PaginationAidellyPublicTasksApi,
} from "./pagination-aidelly-public-tasks-api.js";
import { taskSchema, type Task } from "./task.js";

export type DataTaskListEnvelope = {
  tasks?: Task[];
  pagination?: PaginationAidellyPublicTasksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataTaskListEnvelopeProperties: s.Shape<DataTaskListEnvelope> = {
  tasks: s.optional(s.array(s.lazy(() => taskSchema))),
  pagination: s.optional(s.lazy(() => paginationAidellyPublicTasksApiInternalSchema)),
};

export const dataTaskListEnvelopeInternalSchema: Schema<DataTaskListEnvelope> =
  s.object<DataTaskListEnvelope>(dataTaskListEnvelopeProperties, { additionalProperties: s.json() });

export const dataTaskListEnvelopeSchema: Schema<DataTaskListEnvelope> = s.lazySchema(() =>
  s.object<DataTaskListEnvelope>(
    {
      ...dataTaskListEnvelopeProperties,
      pagination: s.optional(s.lazy(() => paginationAidellyPublicTasksApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

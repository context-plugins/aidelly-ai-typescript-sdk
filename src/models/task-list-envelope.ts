import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTaskListEnvelopeInternalSchema,
  dataTaskListEnvelopeSchema,
  type DataTaskListEnvelope,
} from "./data-task-list-envelope.js";

export type TaskListEnvelope = {
  success: boolean;
  requestId: string;
  data?: DataTaskListEnvelope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskListEnvelopeProperties: s.Shape<TaskListEnvelope> = {
  success: s.boolean(),
  requestId: s.string(),
  data: s.optional(s.lazy(() => dataTaskListEnvelopeInternalSchema)),
  _keysMap: {
    requestId: "request_id",
  },
};

export const taskListEnvelopeInternalSchema: Schema<TaskListEnvelope> = s.object<TaskListEnvelope>(
  taskListEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const taskListEnvelopeSchema: Schema<TaskListEnvelope> = s.lazySchema(() =>
  s.object<TaskListEnvelope>(
    {
      ...taskListEnvelopeProperties,
      data: s.optional(s.lazy(() => dataTaskListEnvelopeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

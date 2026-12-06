import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAidellyPublicTasksApiSchema,
  type DataAidellyPublicTasksApi,
} from "./data-aidelly-public-tasks-api.js";

export type TaskEnvelope = {
  success: boolean;
  requestId: string;
  data?: DataAidellyPublicTasksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskEnvelopeSchema: Schema<TaskEnvelope> = s.object<TaskEnvelope>(
  {
    success: s.boolean(),
    requestId: s.string(),
    data: s.optional(s.lazy(() => dataAidellyPublicTasksApiSchema)),
    _keysMap: {
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);

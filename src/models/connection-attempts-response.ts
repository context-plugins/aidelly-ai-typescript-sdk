import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataConnectionAttemptsResponseSchema,
  type DataConnectionAttemptsResponse,
} from "./data-connection-attempts-response.js";

export type ConnectionAttemptsResponse = {
  success: boolean;
  requestId: string;
  data?: DataConnectionAttemptsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionAttemptsResponseSchema: Schema<ConnectionAttemptsResponse> =
  s.object<ConnectionAttemptsResponse>(
    {
      success: s.boolean(),
      requestId: s.string(),
      data: s.optional(s.lazy(() => dataConnectionAttemptsResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

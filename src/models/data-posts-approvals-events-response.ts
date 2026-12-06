import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postApprovalEventSchema, type PostApprovalEvent } from "./post-approval-event.js";

export type DataPostsApprovalsEventsResponse = {
  events?: PostApprovalEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPostsApprovalsEventsResponseSchema: Schema<DataPostsApprovalsEventsResponse> =
  s.object<DataPostsApprovalsEventsResponse>(
    {
      events: s.optional(s.array(s.lazy(() => postApprovalEventSchema))),
    },
    { additionalProperties: s.json() },
  );

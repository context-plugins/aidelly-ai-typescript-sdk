import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataPostsApprovalsResponse = {
  actionedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPostsApprovalsResponseSchema: Schema<DataPostsApprovalsResponse> =
  s.object<DataPostsApprovalsResponse>(
    {
      actionedCount: s.optional(s.int()),
      _keysMap: {
        actionedCount: "actioned_count",
      },
    },
    { additionalProperties: s.json() },
  );

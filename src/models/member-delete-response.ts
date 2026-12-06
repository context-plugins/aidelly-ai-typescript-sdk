import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemberDeleteResponse = {
  userId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberDeleteResponseSchema: Schema<MemberDeleteResponse> = s.object<MemberDeleteResponse>(
  {
    userId: s.optional(s.string()),
    workspaceId: s.optional(s.string()),
    _keysMap: {
      userId: "user_id",
      workspaceId: "workspace_id",
    },
  },
  { additionalProperties: s.json() },
);

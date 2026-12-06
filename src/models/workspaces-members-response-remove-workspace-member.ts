import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberDeleteResponseSchema, type MemberDeleteResponse } from "./member-delete-response.js";

export type WorkspacesMembersResponseRemoveWorkspaceMember = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: MemberDeleteResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesMembersResponseRemoveWorkspaceMemberSchema: Schema<WorkspacesMembersResponseRemoveWorkspaceMember> =
  s.object<WorkspacesMembersResponseRemoveWorkspaceMember>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => memberDeleteResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

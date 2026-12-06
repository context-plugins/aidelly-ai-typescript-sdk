import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberRoleUpdateResponseSchema,
  type MemberRoleUpdateResponse,
} from "./member-role-update-response.js";

export type WorkspacesMembersResponseUpdateWorkspaceMember = {
  /** @default true */
  success?: true;
  requestId: string;
  data?: MemberRoleUpdateResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesMembersResponseUpdateWorkspaceMemberSchema: Schema<WorkspacesMembersResponseUpdateWorkspaceMember> =
  s.object<WorkspacesMembersResponseUpdateWorkspaceMember>(
    {
      success: s.defaulted(s.literal(true), true),
      requestId: s.string(),
      data: s.optional(s.lazy(() => memberRoleUpdateResponseSchema)),
      _keysMap: {
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );

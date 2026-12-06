import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type WorkspacesMembersRequest = {
  userId: string;
  role: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesMembersRequestSchema: Schema<WorkspacesMembersRequest> =
  s.object<WorkspacesMembersRequest>(
    {
      userId: s.string(),
      role: roleSchema,
      _keysMap: {
        userId: "user_id",
      },
    },
    { additionalProperties: s.json() },
  );

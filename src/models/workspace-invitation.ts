import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

/** A pending workspace invitation */
export type WorkspaceInvitation = {
  id?: string;
  email?: string;
  role?: Role;
  createdAt?: Date;
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspaceInvitationProperties: s.Shape<WorkspaceInvitation> = {
  id: s.optional(s.string()),
  email: s.optional(s.string()),
  role: s.optional(s.lazy(() => roleSchema)),
  createdAt: s.optional(s.dateTime()),
  expiresAt: s.optional(s.dateTime()),
  _keysMap: {
    createdAt: "created_at",
    expiresAt: "expires_at",
  },
};

export const workspaceInvitationInternalSchema: Schema<WorkspaceInvitation> = s.object<WorkspaceInvitation>(
  workspaceInvitationProperties,
  { additionalProperties: s.json() },
);

export const workspaceInvitationSchema: Schema<WorkspaceInvitation> = s.lazySchema(() =>
  s.object<WorkspaceInvitation>(
    {
      ...workspaceInvitationProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);

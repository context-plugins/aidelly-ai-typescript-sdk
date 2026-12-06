import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

/** A workspace member */
export type WorkspaceMembership = {
  userId?: string;
  name?: string;
  email?: string;
  role?: Role;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspaceMembershipProperties: s.Shape<WorkspaceMembership> = {
  userId: s.optional(s.string()),
  name: s.optional(s.string()),
  email: s.optional(s.string()),
  role: s.optional(s.lazy(() => roleSchema)),
  createdAt: s.optional(s.dateTime()),
  _keysMap: {
    userId: "user_id",
    createdAt: "created_at",
  },
};

export const workspaceMembershipInternalSchema: Schema<WorkspaceMembership> = s.object<WorkspaceMembership>(
  workspaceMembershipProperties,
  { additionalProperties: s.json() },
);

export const workspaceMembershipSchema: Schema<WorkspaceMembership> = s.lazySchema(() =>
  s.object<WorkspaceMembership>(
    {
      ...workspaceMembershipProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RoleWorkspacesInvitationsRequest = {
  Admin: "admin",
  Member: "member",
  Client: "client",
} as const;
export type RoleWorkspacesInvitationsRequest =
  | (typeof RoleWorkspacesInvitationsRequest)[keyof typeof RoleWorkspacesInvitationsRequest]
  | (string & {});

export const roleWorkspacesInvitationsRequestSchema: EnumSchema<RoleWorkspacesInvitationsRequest> =
  s.enumOf<RoleWorkspacesInvitationsRequest>(RoleWorkspacesInvitationsRequest);

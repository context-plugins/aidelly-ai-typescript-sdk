import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Caller's role in this workspace. `owner` is the billing owner; `admin` can manage members and
 * approve posts; `member` can author posts but may require approval before they publish.
 */
export const RolePublicWorkspace = {
  Owner: "owner",
  Admin: "admin",
  Member: "member",
} as const;
export type RolePublicWorkspace =
  | (typeof RolePublicWorkspace)[keyof typeof RolePublicWorkspace]
  | (string & {});

export const rolePublicWorkspaceSchema: EnumSchema<RolePublicWorkspace> =
  s.enumOf<RolePublicWorkspace>(RolePublicWorkspace);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kindAidellyPublicWorkspacesApiSchema,
  type KindAidellyPublicWorkspacesApi,
} from "./kind-aidelly-public-workspaces-api.js";
import { rolePublicWorkspaceSchema, type RolePublicWorkspace } from "./role-public-workspace.js";

export type PublicWorkspace = {
  /** Workspace ID to pass as `x-aidelly-workspace-id` or MCP `workspace_id`. */
  id?: string;
  slug?: string | null;
  name?: string;
  /**
   * Caller's role in this workspace. `owner` is the billing owner; `admin` can manage members and
   * approve posts; `member` can author posts but may require approval before they publish.
   */
  role?: RolePublicWorkspace;
  status?: string | null;
  kind?: KindAidellyPublicWorkspacesApi;
  isOwner?: boolean;
  isBillingOwner?: boolean;
  isCurrent?: boolean;
  createdAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicWorkspaceSchema: Schema<PublicWorkspace> = s.object<PublicWorkspace>(
  {
    id: s.optional(s.string()),
    slug: s.optionalNullable(s.string()),
    name: s.optional(s.string()),
    role: s.optional(s.lazy(() => rolePublicWorkspaceSchema)),
    status: s.optionalNullable(s.string()),
    kind: s.optional(s.lazy(() => kindAidellyPublicWorkspacesApiSchema)),
    isOwner: s.optional(s.boolean()),
    isBillingOwner: s.optional(s.boolean()),
    isCurrent: s.optional(s.boolean()),
    createdAt: s.optionalNullable(s.dateTime()),
    _keysMap: {
      isOwner: "is_owner",
      isBillingOwner: "is_billing_owner",
      isCurrent: "is_current",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);

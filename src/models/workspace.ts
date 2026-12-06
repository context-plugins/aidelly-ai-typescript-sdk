import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kindAidellyPublicWorkspacesApiSchema,
  type KindAidellyPublicWorkspacesApi,
} from "./kind-aidelly-public-workspaces-api.js";
import { roleSchema, type Role } from "./role.js";
import { workspaceTypeSchema, type WorkspaceType } from "./workspace-type.js";

/** A workspace object representing an Aidelly workspace */
export type Workspace = {
  id?: string;
  slug?: string | null;
  name?: string;
  role?: Role;
  status?: string | null;
  kind?: KindAidellyPublicWorkspacesApi;
  workspaceType?: WorkspaceType;
  isOwner?: boolean;
  isBillingOwner?: boolean;
  isCurrent?: boolean;
  createdAt?: Date | null;
  updatedAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceSchema: Schema<Workspace> = s.object<Workspace>(
  {
    id: s.optional(s.string()),
    slug: s.optionalNullable(s.string()),
    name: s.optional(s.string()),
    role: s.optional(s.lazy(() => roleSchema)),
    status: s.optionalNullable(s.string()),
    kind: s.optional(s.lazy(() => kindAidellyPublicWorkspacesApiSchema)),
    workspaceType: s.optional(s.lazy(() => workspaceTypeSchema)),
    isOwner: s.optional(s.boolean()),
    isBillingOwner: s.optional(s.boolean()),
    isCurrent: s.optional(s.boolean()),
    createdAt: s.optionalNullable(s.dateTime()),
    updatedAt: s.optionalNullable(s.dateTime()),
    _keysMap: {
      workspaceType: "workspace_type",
      isOwner: "is_owner",
      isBillingOwner: "is_billing_owner",
      isCurrent: "is_current",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceLimitsSchema, type WorkspaceLimits } from "./workspace-limits.js";
import { workspaceSchema, type Workspace } from "./workspace.js";

export type DataWorkspacesResponse = {
  /** A workspace object representing an Aidelly workspace */
  workspace?: Workspace;
  /** Usage limits for a workspace */
  limits?: WorkspaceLimits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataWorkspacesResponseSchema: Schema<DataWorkspacesResponse> = s.object<DataWorkspacesResponse>(
  {
    workspace: s.optional(s.lazy(() => workspaceSchema)),
    limits: s.optional(s.lazy(() => workspaceLimitsSchema)),
  },
  { additionalProperties: s.json() },
);

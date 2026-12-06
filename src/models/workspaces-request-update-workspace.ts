import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kindAidellyPublicWorkspacesApiSchema,
  type KindAidellyPublicWorkspacesApi,
} from "./kind-aidelly-public-workspaces-api.js";
import { workspaceTypeSchema, type WorkspaceType } from "./workspace-type.js";

export type WorkspacesRequestUpdateWorkspace = {
  name?: string;
  archived?: boolean;
  kind?: KindAidellyPublicWorkspacesApi;
  workspaceType?: WorkspaceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspacesRequestUpdateWorkspaceProperties: s.Shape<WorkspacesRequestUpdateWorkspace> = {
  name: s.optional(s.string()),
  archived: s.optional(s.boolean()),
  kind: s.optional(s.lazy(() => kindAidellyPublicWorkspacesApiSchema)),
  workspaceType: s.optional(s.lazy(() => workspaceTypeSchema)),
  _keysMap: {
    workspaceType: "workspace_type",
  },
};

export const workspacesRequestUpdateWorkspaceInternalSchema: Schema<WorkspacesRequestUpdateWorkspace> =
  s.object<WorkspacesRequestUpdateWorkspace>(workspacesRequestUpdateWorkspaceProperties, {
    additionalProperties: s.json(),
  });

export const workspacesRequestUpdateWorkspaceSchema: Schema<WorkspacesRequestUpdateWorkspace> = s.lazySchema(
  () =>
    s.object<WorkspacesRequestUpdateWorkspace>(
      {
        ...workspacesRequestUpdateWorkspaceProperties,
        name: s.optional(s.string().check(s.minLength(1), s.maxLength(100))),
      },
      { additionalProperties: s.json() },
    ),
);

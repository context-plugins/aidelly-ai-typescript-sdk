import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicWorkspaceSchema, type PublicWorkspace } from "./public-workspace.js";

export type DataAidellyPublicWorkspacesApi = {
  workspaces?: PublicWorkspace[];
  count?: number;
  currentWorkspaceId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAidellyPublicWorkspacesApiSchema: Schema<DataAidellyPublicWorkspacesApi> =
  s.object<DataAidellyPublicWorkspacesApi>(
    {
      workspaces: s.optional(s.array(s.lazy(() => publicWorkspaceSchema))),
      count: s.optional(s.int()),
      currentWorkspaceId: s.optionalNullable(s.string()),
      _keysMap: {
        currentWorkspaceId: "current_workspace_id",
      },
    },
    { additionalProperties: s.json() },
  );

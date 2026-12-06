import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceTypeSchema, type WorkspaceType } from "./workspace-type.js";

export type WorkspacesRequest = {
  name: string;
  workspaceType?: WorkspaceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspacesRequestProperties: s.Shape<WorkspacesRequest> = {
  name: s.string(),
  workspaceType: s.optional(s.lazy(() => workspaceTypeSchema)),
  _keysMap: {
    workspaceType: "workspace_type",
  },
};

export const workspacesRequestInternalSchema: Schema<WorkspacesRequest> = s.object<WorkspacesRequest>(
  workspacesRequestProperties,
  { additionalProperties: s.json() },
);

export const workspacesRequestSchema: Schema<WorkspacesRequest> = s.lazySchema(() =>
  s.object<WorkspacesRequest>(
    {
      ...workspacesRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);

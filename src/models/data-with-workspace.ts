import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSchema, type Workspace } from "./workspace.js";

export type DataWithWorkspace = {
  /** A workspace object representing an Aidelly workspace */
  workspace?: Workspace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataWithWorkspaceSchema: Schema<DataWithWorkspace> = s.object<DataWithWorkspace>(
  {
    workspace: s.optional(s.lazy(() => workspaceSchema)),
  },
  { additionalProperties: s.json() },
);
